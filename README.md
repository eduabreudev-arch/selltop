# SELLTOP

<p align="center">

Sistema SaaS moderno desenvolvido em Flask, com foco em arquitetura limpa, autenticação segura, escalabilidade e boas práticas de engenharia de software.

</p>

---

## Sobre

O SELLTOP é um projeto desenvolvido para servir como base para aplicações SaaS modernas.

O objetivo não é apenas implementar funcionalidades, mas construir uma arquitetura profissional, organizada e preparada para crescimento.

O projeto segue princípios de separação de responsabilidades, componentes reutilizáveis, experiência do usuário (UX), segurança e facilidade de manutenção.

---

## Principais funcionalidades

- Login
- Cadastro de usuários
- Recuperação de senha
- Verificação de e-mail
- Gerenciamento de perfil
- Controle de sessão
- Controle de permissões (IAM)
- Dashboard
- Administração de usuários
- Tema claro e escuro
- Componentes reutilizáveis
- Layout responsivo
- Deploy automatizado

---

## 🚀 Demonstração

🔗 **Aplicação:** https://selltop.vercel.app

> A versão online é implantada automaticamente através da Vercel.

---

## Arquitetura

```
Cliente
      │
      ▼
Controllers
      │
      ▼
Services
      │
      ▼
Repositories
      │
      ▼
Database
```

O projeto foi organizado para manter baixo acoplamento entre as camadas.

Cada responsabilidade possui seu próprio módulo, facilitando testes, manutenção e evolução da aplicação.

---

## Estrutura

```text
app/

├── controllers/
├── middleware/
├── repositories/
├── services/
├── templates/
│   ├── components/
│   ├── layouts/
│   └── pages/
├── validators/
├── models/
├── database/
└── utils/

static/

├── css/
├── js/
├── img/
└── vendor/

api/

└── index.py
```

---

## Tecnologias

### Backend

- Python
- Flask
- SQLAlchemy
- Alembic

### Banco de dados

- SQLite (desenvolvimento)
- Turso (produção)

### Front-end

- Bootstrap 5.3
- Bootstrap Icons
- JavaScript
- CSS Modular

### Infraestrutura

- Docker
- Docker Compose
- Vercel

---

## Segurança

O projeto possui:

- Hash de senhas
- Sessões protegidas
- Controle de acesso por perfil
- Middleware de autenticação
- Tokens para redefinição de senha
- Validação frontend
- Validação backend

---

## Interface

O front-end foi desenvolvido utilizando componentes reutilizáveis.

Exemplos:

- Inputs
- Alertas
- Navbar
- Cards
- Botões

Toda a interface foi preparada para suportar tema claro e escuro.

---

## Fluxo de autenticação

```
Cadastro

↓

Verificação por e-mail

↓

Login

↓

Sessão autenticada

↓

Dashboard

↓

Logout
```

---

## Como executar

Clone o projeto

```bash
git clone https://github.com/usuario/selltop.git
```

Instale as dependências

```bash
pip install -r requirements.txt
```

Configure o arquivo `.env`

Execute

```bash
flask run
```

Ou utilize Docker

```bash
docker compose up --build
```

---

## Variáveis de ambiente

```env
SECRET_KEY=

DATABASE=

TURSO_URL=

TURSO_AUTH_TOKEN=

MAIL_SERVER=

MAIL_PORT=

MAIL_USERNAME=

MAIL_PASSWORD=

BASE_URL=
```

---

## Deploy

Produção

- Vercel
- Turso Database

---

## Roadmap

- Dashboard analítico
- Gestão de clientes
- Gestão de produtos
- Gestão financeira
- API REST
- Integração com IA
- Multiempresa
- Auditoria
- Logs
- Testes automatizados

---

## Objetivos do projeto

Este projeto foi desenvolvido com foco em:

- Arquitetura limpa
- Escalabilidade
- Reutilização de componentes
- Boas práticas
- Segurança
- Organização de código

---

## Licença

MIT
