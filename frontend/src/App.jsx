import { useEffect, useMemo, useState } from "react";

const API_URL = "/api/clientes/";

const formularioVazio = {
  nome: "",
  email: "",
  telefone: "",
  endereco: ""
};

function App() {
  const [clientes, setClientes] = useState([]);
  const [formulario, setFormulario] = useState(formularioVazio);
  const [clienteEditando, setClienteEditando] = useState(null);
  const [busca, setBusca] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarClientes() {
    setCarregando(true);
    setErro("");
    try {
      const resposta = await fetch(API_URL);
      if (!resposta.ok) throw new Error("Não foi possível carregar os clientes.");
      const dados = await resposta.json();
      setClientes(dados);
    } catch {
      setErro("Não foi possível conectar ao servidor. Confira se o Django está rodando.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarClientes();
  }, []);

  const clientesFiltrados = useMemo(() => {
    return clientes.filter((cliente) =>
      cliente.nome.toLowerCase().includes(busca.toLowerCase())
    );
  }, [clientes, busca]);

  function atualizarCampo(evento) {
    const { name, value } = evento.target;
    setFormulario((atual) => ({ ...atual, [name]: value }));
  }

  async function salvarCliente(evento) {
    evento.preventDefault();
    setErro("");

    const metodo = clienteEditando ? "PUT" : "POST";
    const url = clienteEditando ? `${API_URL}${clienteEditando}/` : API_URL;

    try {
      const resposta = await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formulario)
      });

      if (!resposta.ok) {
        const dados = await resposta.json();
        const mensagem = Object.values(dados).flat().join(" ");
        throw new Error(mensagem || "Confira os dados informados.");
      }

      setFormulario(formularioVazio);
      setClienteEditando(null);
      await carregarClientes();
    } catch (erroSalvar) {
      setErro(erroSalvar.message || "Ocorreu um erro ao salvar.");
    }
  }

  function editarCliente(cliente) {
    setClienteEditando(cliente.id);
    setFormulario({
      nome: cliente.nome,
      email: cliente.email || "",
      telefone: cliente.telefone || "",
      endereco: cliente.endereco || ""
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function excluirCliente(id) {
    const confirmou = window.confirm("Deseja realmente excluir este cliente?");
    if (!confirmou) return;

    try {
      const resposta = await fetch(`${API_URL}${id}/`, { method: "DELETE" });
      if (!resposta.ok) throw new Error();
      await carregarClientes();
    } catch {
      setErro("Não foi possível excluir o cliente.");
    }
  }

  function cancelarEdicao() {
    setClienteEditando(null);
    setFormulario(formularioVazio);
    setErro("");
  }

  return (
    <main className="pagina">
      <header className="topo">
        <div className="marca">
          <div className="marca-icone">CC</div>
          <div>
            <strong>Cadastro de Clientes</strong>
            <span>Painel de gerenciamento</span>
          </div>
        </div>
        <span className="status"><i /> Sistema simples</span>
      </header>

      <section className="conteudo">
        <div className="titulo">
          <div>
            <p className="sobretitulo">GESTÃO DE CLIENTES</p>
            <h1>Clientes</h1>
            <p className="subtitulo">Cadastre e organize as informações dos seus clientes.</p>
          </div>
          <div className="contador">
            <span>Total de clientes</span>
            <strong>{clientes.length}</strong>
          </div>
        </div>

        {erro && <div className="alerta">{erro}</div>}

        <section className="painel formulario-painel">
          <div className="painel-titulo">
            <div>
              <h2>{clienteEditando ? "Editar cliente" : "Novo cliente"}</h2>
              <p>Preencha os campos abaixo.</p>
            </div>
            <span className="etiqueta">{clienteEditando ? "EDIÇÃO" : "CADASTRO"}</span>
          </div>

          <form onSubmit={salvarCliente}>
            <div className="campos">
              <label className="campo">
                Nome *
                <input name="nome" value={formulario.nome} onChange={atualizarCampo}
                  placeholder="Nome completo" required maxLength="120" />
              </label>
              <label className="campo">
                E-mail
                <input name="email" type="email" value={formulario.email}
                  onChange={atualizarCampo} placeholder="cliente@email.com" />
              </label>
              <label className="campo">
                Telefone
                <input name="telefone" value={formulario.telefone}
                  onChange={atualizarCampo} placeholder="(00) 00000-0000" maxLength="30" />
              </label>
              <label className="campo">
                Endereço
                <input name="endereco" value={formulario.endereco}
                  onChange={atualizarCampo} placeholder="Rua, número, bairro" maxLength="200" />
              </label>
            </div>
            <div className="acoes-formulario">
              {clienteEditando && (
                <button type="button" className="botao secundario" onClick={cancelarEdicao}>
                  Cancelar
                </button>
              )}
              <button className="botao primario" type="submit">
                {clienteEditando ? "Salvar alterações" : "+ Cadastrar cliente"}
              </button>
            </div>
          </form>
        </section>

        <section className="painel lista-painel">
          <div className="painel-titulo lista-cabecalho">
            <div>
              <h2>Clientes cadastrados</h2>
              <p>Consulte e gerencie seus registros.</p>
            </div>
            <input className="pesquisa" value={busca} onChange={(e) => setBusca(e.target.value)}
              placeholder="Pesquisar por nome..." aria-label="Pesquisar por nome" />
          </div>

          {carregando ? (
            <p className="estado-vazio">Carregando clientes...</p>
          ) : clientesFiltrados.length === 0 ? (
            <div className="estado-vazio">
              <div className="vazio-icone">⌕</div>
              <strong>{busca ? "Nenhum resultado encontrado" : "Nenhum cliente cadastrado"}</strong>
              <span>{busca ? "Tente pesquisar por outro nome." : "Cadastre o primeiro cliente usando o formulário acima."}</span>
            </div>
          ) : (
            <div className="tabela-area">
              <table>
                <thead>
                  <tr>
                    <th>CLIENTE</th>
                    <th>TELEFONE</th>
                    <th>E-MAIL</th>
                    <th>ENDEREÇO</th>
                    <th className="coluna-acoes">AÇÕES</th>
                  </tr>
                </thead>
                <tbody>
                  {clientesFiltrados.map((cliente) => (
                    <tr key={cliente.id}>
                      <td className="nome-cliente">{cliente.nome}</td>
                      <td>{cliente.telefone || "—"}</td>
                      <td>{cliente.email || "—"}</td>
                      <td>{cliente.endereco || "—"}</td>
                      <td className="botoes-tabela">
                        <button className="link-acao editar" onClick={() => editarCliente(cliente)}>Editar</button>
                        <button className="link-acao excluir" onClick={() => excluirCliente(cliente.id)}>Excluir</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <footer>Projeto de portfólio • React + Django + SQLite</footer>
      </section>
    </main>
  );
}

export default App;
