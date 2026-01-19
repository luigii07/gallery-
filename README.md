# Gallery+

Uma plataforma completa de gerenciamento de fotos e álbuns construída com tecnologias modernas e melhores práticas de desenvolvimento.

## 📋 Sobre o Projeto

Gallery+ é uma aplicação full-stack que permite aos usuários criar, organizar e gerenciar suas fotos em álbuns personalizados. Com uma interface intuitiva e responsiva, oferece uma experiência agradável para navegar, buscar e organizar suas imagens.

A aplicação foi desenvolvida como parte do programa **Rocketseat - 2 React** e segue padrões profissionais de arquitetura, separação de responsabilidades e boas práticas de código.

## 🎯 Características Principais

- ✅ **Criação de Álbuns**: Organize suas fotos em coleções personalizadas
- ✅ **Upload de Fotos**: Faça upload de imagens com validação de formato e tamanho
- ✅ **Busca e Filtro**: Busque fotos por título ou filtre por álbum
- ✅ **Navegação**: Navegue entre fotos com botões anterior/próxima
- ✅ **Gerenciamento**: Associe fotos a múltiplos álbuns
- ✅ **Interface Responsiva**: Design adaptável para diferentes dispositivos
- ✅ **Arquitetura Escalável**: Código organizado e fácil de manter

## 🏗️ Arquitetura do Projeto

A aplicação segue uma arquitetura **cliente-servidor** dividida em duas partes principais:

```
gallery+/
├── server/          # Backend (API RESTful)
│   ├── Express + TypeScript
│   ├── Prisma ORM
│   └── PostgreSQL
│
├── web/             # Frontend (React)
│   ├── React + TypeScript
│   ├── Vite
│   └── CSS
│
└── README.md        # Este arquivo
```

### Backend (Server)

API RESTful responsável por:
- Gerenciamento de dados de fotos e álbuns
- Upload e armazenamento de arquivos
- Validação de dados
- Persistência em banco de dados PostgreSQL

**Tecnologias**: Express.js, TypeScript, Prisma ORM, PostgreSQL, Multer

📖 [Documentação Completa do Backend](./server/README.md)

### Frontend (Web)

Interface gráfica responsável por:
- Apresentação de dados de fotos e álbuns
- Interação do usuário (criar, buscar, organizar)
- Comunicação com API backend
- Experiência do usuário responsiva

**Tecnologias**: React, TypeScript, Vite, CSS, Axios

📖 [Documentação Completa do Frontend](./web/README.md)

## 🚀 Iniciando Rápido

### Pré-requisitos Globais

- [Node.js](https://nodejs.org/en/) v18 ou superior
- [PostgreSQL](https://www.postgresql.org/) v12 ou superior
- [pnpm](https://pnpm.io/) (recomendado) ou npm

## 🔌 Endpoints Disponíveis

### Álbuns

- `POST /api/albums` - Criar álbum
- `GET /api/albums` - Listar álbuns
- `GET /api/albums/:id` - Obter álbum com fotos
- `DELETE /api/albums/:id` - Deletar álbum
- `POST /api/albums/:id/photos` - Adicionar fotos ao álbum
- `PUT /api/albums/:id/photos` - Remover fotos do álbum

### Fotos

- `POST /api/photos` - Criar foto
- `GET /api/photos` - Listar fotos (com busca e filtro)
- `GET /api/photos/:id` - Obter foto com navegação
- `DELETE /api/photos/:id` - Deletar foto

### Upload

- `POST /api/uploads` - Upload de imagem

Para mais detalhes, veja a [documentação da API](./server/README.md#-endpoints-da-api).

## 📚 Documentação

Cada pasta possui sua própria documentação detalhada:

- **[Backend (Server)](./server/README.md)** - Documentação completa da API
- **[Frontend (Web)](./web/README.md)** - Documentação completa da interface

## 🛠️ Stack Tecnológico

### Backend

| Tecnologia | Versão | Propósito |
|-----------|--------|----------|
| Node.js | >=18 | Runtime |
| Express.js | ^5.2.1 | Framework web |
| TypeScript | ^5.9.3 | Tipagem |
| Prisma | ^7.2.0 | ORM |
| PostgreSQL | ^8.16.3 | Banco de dados |
| Zod | ^4.3.5 | Validação |
| Multer | ^2.0.2 | Upload |

### Frontend

| Tecnologia | Versão | Propósito |
|-----------|--------|----------|
| React | ^19 | Framework UI |
| TypeScript | ^5.9.3 | Tipagem |
| Vite | ^6.2.0 | Build tool |
| Axios | ^1.7.7 | HTTP client |
| Zod | ^4.3.5 | Validação |
| ESLint | ^9.18.0 | Linter |
| ReactQuery | ^5.90.18 | Consumo de API |


**Última atualização:** Janeiro 2025

**Desenvolvido com ❤️ utilizando Express, React e TypeScript**