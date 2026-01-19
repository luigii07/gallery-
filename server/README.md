# Gallery+ API

API RESTful para gerenciamento de fotos e álbuns, construída com Express e Prisma.

## Descrição

Esta aplicação é o back-end para uma plataforma de galeria de fotos. Usuários podem criar álbuns, fazer upload de fotos, organizar imagens em coleções e navegar entre suas fotos.

## Principais Tecnologias

- **Framework:** [Express](https://expressjs.com/)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
- **ORM:** [Prisma](https://www.prisma.io/)
- **Banco de Dados:** [PostgreSQL](https://www.postgresql.org/)
- **Upload de Arquivos:** [Multer](https://github.com/expressjs/multer)
- **Validação:** [Zod](https://zod.dev/)
- **CORS:** [Cors](https://github.com/expressjs/cors)

## Rotas da API (Endpoints)

A seguir, a lista de rotas disponíveis na API:

### Álbuns

- `POST /albums`: Cria um novo álbum.
  - Response:
    
    ```json
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Natureza",
      "createdAt": "2025-01-15T10:30:00Z"
    }
    ```

- `GET /albums`: Lista todos os álbuns.
  - Response:
    
    ```json
    [
      {
        "id": "550e8400-e29b-41d4-a716-446655440000",
        "title": "Natureza",
        "createdAt": "2025-01-15T10:30:00Z"
      },
      {
        "id": "650e8400-e29b-41d4-a716-446655440001",
        "title": "Viagem",
        "createdAt": "2025-01-15T11:45:00Z"
      }
    ]
    ```

- `GET /albums/:id`: Obtém um álbum específico com todas as suas fotos.
  - Response:
    
    ```json
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Natureza",
      "createdAt": "2025-01-15T10:30:00Z",
      "photos": [
        {
          "id": "750e8400-e29b-41d4-a716-446655440002",
          "title": "Montanha",
          "imageURL": "abc123def456-mountain.jpg",
          "createdAt": "2025-01-15T10:35:00Z"
        }
      ]
    }
    ```

- `DELETE /albums/:id`: Deleta um álbum.
  - Response:
    
    ```json
    {
      "message": "Álbum excluído com sucesso!"
    }
    ```

- `POST /albums/:id/photos`: Adiciona fotos a um álbum.
  - Response:
    
    ```json
    {
      "message": "Álbum atualizado com sucesso!"
    }
    ```

- `PUT /albums/:id/photos`: Remove fotos de um álbum.
  - Response:
    
    ```json
    {
      "message": "Álbum atualizado com sucesso!"
    }
    ```

### Fotos

- `POST /photos`: Cria uma nova foto.
  - Response:
    
    ```json
    {
      "id": "750e8400-e29b-41d4-a716-446655440002",
      "title": "Sunset",
      "imageURL": "abc123def456-sunset.jpg",
      "createdAt": "2025-01-15T10:40:00Z",
      "albums": [
        {
          "id": "550e8400-e29b-41d4-a716-446655440000",
          "title": "Natureza"
        }
      ]
    }
    ```

- `GET /photos`: Lista todas as fotos com opções de busca e filtro.
  - Query Parameters: `query` (busca por título), `albumId` (filtrar por álbum)
  - Response:
    
    ```json
    [
      {
        "id": "750e8400-e29b-41d4-a716-446655440002",
        "title": "Sunset",
        "imageURL": "abc123def456-sunset.jpg",
        "createdAt": "2025-01-15T10:40:00Z",
        "albums": [
          {
            "id": "550e8400-e29b-41d4-a716-446655440000",
            "title": "Natureza"
          }
        ]
      }
    ]
    ```

- `GET /photos/:id`: Obtém uma foto com navegação (anterior/próxima).
  - Response:
    
    ```json
    {
      "current": {
        "id": "750e8400-e29b-41d4-a716-446655440002",
        "title": "Sunset",
        "imageURL": "abc123def456-sunset.jpg",
        "createdAt": "2025-01-15T10:40:00Z",
        "albums": [
          {
            "id": "550e8400-e29b-41d4-a716-446655440000",
            "title": "Natureza"
          }
        ]
      },
      "previousPhotoId": "650e8400-e29b-41d4-a716-446655440001",
      "nextPhotoId": "850e8400-e29b-41d4-a716-446655440003",
    }
    ```

- `DELETE /photos/:id`: Deleta uma foto.
  - Response:
    
    ```json
    {
      "message": "Foto removida com sucesso!"
    }
    ```

### Upload de Arquivos

- `POST /uploads`: Faz upload de uma imagem.
  - Response:
    
    ```json
    {
      "filename": "abc123def456-sunset.jpg"
    }
    ```

## Como Começar

Siga as instruções abaixo para configurar e executar o projeto em seu ambiente local.

### Pré-requisitos

- [Node.js](https://nodejs.org/en/) (versão 18 ou superior)
- [PostgreSQL](https://www.postgresql.org/) (versão 12 ou superior)
- [pnpm](https://pnpm.io/) (recomendado) ou npm

### Instalação

1. **Clone o repositório:**

    ```bash
    git clone https://github.com/seu-usuario/gallery+.git
    cd gallery+/server
    ```

2. **Instale as dependências:**

    ```bash
    pnpm install
    ```

3. **Configure o ambiente:**
    - Renomeie o arquivo `.env.example` para `.env`.
    - Preencha as variáveis de ambiente no arquivo `.env`:

    ```env
    PORT=3000
    DATABASE_URL=postgresql://user:password@localhost:5432/gallery_plus
    ```

4. **Configure o banco de dados:**

    ```bash
    pnpm dlx prisma generate
    ```

### Executando a Aplicação

- **Modo de desenvolvimento:**

  ```bash
  pnpm dev
  ```

  A aplicação estará disponível em `http://localhost:3000`.

- **Modo de produção:**

  ```bash
  pnpm build
  pnpm start
  ```