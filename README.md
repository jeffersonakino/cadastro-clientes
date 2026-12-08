# Cadastro de Clientes

Projeto simples para portfólio, feito com React + Vite no frontend e Python + Django REST Framework no backend. O banco de dados é SQLite.

## Requisitos
- Python 3.10 ou superior
- Node.js LTS e npm

## 1. Backend (Django)

Abra um terminal no VS Code, na pasta `backend`:

### Windows PowerShell
```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
py manage.py makemigrations
py manage.py migrate
py manage.py runserver
```

Se o PowerShell bloquear a ativação do ambiente virtual, execute:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
```

O backend ficará em `http://127.0.0.1:8000`.

## 2. Frontend (React)

Abra um **segundo terminal** no VS Code, na pasta `frontend`:

```powershell
cd frontend
npm install
npm run dev
```

Abra o endereço mostrado pelo Vite, normalmente `http://localhost:5173`.

## Funcionalidades
- Cadastrar cliente
- Listar clientes
- Pesquisar por nome
- Editar cliente
- Excluir cliente
- Exibir total de clientes

## Campos do cadastro
- Nome (obrigatório)
- E-mail
- Telefone
- Endereço

## Observações
- O SQLite é criado automaticamente pelo Django no primeiro `migrate`.
- Mantenha os dois terminais abertos enquanto estiver usando o sistema.
- Este projeto é um ponto de partida para aprendizado e portfólio. Antes de usar com dados reais de clientes, implemente autenticação, permissões, validações adicionais e proteção adequada.
