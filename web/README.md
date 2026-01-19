# Gallery+ Web

Aplicação front-end para gerenciamento de fotos e álbuns, construída com React e Vite.

## Descrição

Esta aplicação é o front-end para uma plataforma de galeria de fotos. Usuários podem criar álbuns, fazer upload de fotos, organizar imagens em coleções, navegar entre suas fotos e gerenciar sua galeria de forma intuitiva e responsiva.

## Principais Tecnologias

- **Framework:** [React](https://react.dev/)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Estilização:** [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)
- **Validação:** [Zod](https://zod.dev/)
- **HTTP Client:** [Axios](https://axios-http.com/)
- **Linter:** [ESLint](https://eslint.org/)
- **React Query:** [ReactQuery](https://tanstack.com/query/latest)

## Rotas da Aplicação

A seguir, as rotas disponíveis na aplicação:

### Páginas Principais

- `/` - **Home**: Página inicial com listagem de fotos e álbuns
- `/components` - **Componentes**: Página de demonstração de componentes da aplicação
- `/photo/:id` - **Detalhes da Foto**: Página com detalhes completos da foto, navegação entre fotos anteriores/próximas e gerenciamento de álbuns

## Como Começar

Siga as instruções abaixo para configurar e executar o projeto em seu ambiente local.

### Pré-requisitos

- [Node.js](https://nodejs.org/en/) (versão 18 ou superior)
- [pnpm](https://pnpm.io/) (recomendado) ou npm

### Instalação

1. **Clone o repositório:**

    ```bash
    git clone https://github.com/seu-usuario/gallery+.git
    cd gallery+/web
    ```

2. **Instale as dependências:**

    ```bash
    pnpm install
    ```

3. **Configure o ambiente:**
    - Renomeie o arquivo `.env.example` para `.env`.
    - Preencha as variáveis de ambiente no arquivo `.env`:

    ```env
    VITE_API_URL=http://localhost:3000/api
    ```

### Executando a Aplicação

- **Modo de desenvolvimento:**

  ```bash
  pnpm run dev
  ```

  A aplicação estará disponível em `http://localhost:5173`.

- **Build para produção:**

  ```bash
  pnpm build
  ```

  Os arquivos compilados estarão em `dist/`.

- **Preview da build de produção:**

  ```bash
  pnpm preview
  ```

## Componentes Principais

### UI Components

- **Button**: Botão reutilizável com variações
- **ButtonIcon**: Botão com ícone
- **Card**: Componente de card para exibição de conteúdo
- **Dialog**: Componente de modal
- **Input**: Inputs de texto, arquivo e checkbox
- **Badge**: Componente de badge/tag
- **Skeleton**: Componente de carregamento

### Feature Components

- **PhotosList**: Lista de fotos com filtros
- **PhotoNavigator**: Navegação entre fotos (anterior/próxima)
- **PhotoNewDialog**: Modal para criar nova foto
- **AlbumListSelectable**: Lista de álbuns selecionáveis
- **AlbumNewDialog**: Modal para criar novo álbum
- **PhotosSearch**: Barra de busca de fotos

## Hooks Customizados

### Albums

- `useAlbum()` - Gerencia um álbum específico
- `useAlbums()` - Gerencia lista de álbuns
- `usePhotoAlbums()` - Gerencia álbuns de uma foto

### Photos

- `usePhoto()` - Gerencia uma foto específica
- `usePhotos()` - Gerencia lista de fotos

## Scripts Disponíveis

```bash
# Inicia o servidor de desenvolvimento
pnpm dev

# Build para produção
pnpm build

# Preview da build de produção
pnpm preview

# Executa o linter
pnpm lint

# Executa o linter com correção automática
pnpm lint:fix
```

## Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
# URL base da API
VITE_API_URL=http://localhost:3000/api
```

## Padrões e Boas Práticas

### Estrutura de Pastas por Feature

A aplicação segue o padrão de estrutura por features/contextos:

```
contexts/
├── albums/
│   ├── components/    # Componentes específicos de álbuns
│   ├── hooks/         # Hooks customizados
│   ├── models/        # Tipos e interfaces
│   └── schemas.ts     # Validação (Zod)
└── photos/
    ├── components/    # Componentes específicos de fotos
    ├── hooks/         # Hooks customizados
    ├── models/        # Tipos e interfaces
    └── schemas.ts     # Validação (Zod)
```

### Naming Conventions

- **Componentes**: PascalCase (ex: `PhotoList.tsx`)
- **Hooks**: camelCase com prefixo `use` (ex: `usePhotos.ts`)
- **Tipos/Interfaces**: PascalCase (ex: `Photo`, `Album`)
- **Variáveis**: camelCase (ex: `photoId`, `albumList`)
- **Constantes**: UPPER_SNAKE_CASE (ex: `MAX_FILE_SIZE`)

### Componentes

Todos os componentes seguem o padrão funcional com TypeScript:

```typescript
interface ComponentProps {
  prop1: string;
  prop2?: number;
}

export function Component({ prop1, prop2 }: ComponentProps) {
  return <div>{prop1}</div>;
}
```

### Hooks Customizados

Hooks reutilizáveis para lógica comum:

```typescript
export function usePhotos() {
  const [photos, setPhotos] = useState([]);
  // lógica do hook
  return { photos };
}
```

## Integração com Backend

A aplicação se comunica com o backend através de requisições HTTP configuradas em `src/helpers/api.ts`.

**Base URL**: `http://localhost:3000/api`

Endpoints disponíveis:
- `GET /albums` - Listar álbuns
- `POST /albums` - Criar álbum
- `GET /photos` - Listar fotos
- `POST /photos` - Criar foto
- `POST /uploads` - Upload de arquivo

## Troubleshooting

### Porta já está em uso

Se a porta 5173 já está em uso, o Vite automaticamente escolherá outra porta disponível.

### API não conecta

Certifique-se que:
1. A variável `VITE_API_URL` está configurada corretamente
2. O servidor backend está rodando em `http://localhost:3000`
3. CORS está habilitado no backend

### Build falha com erros TypeScript

Execute o lint e corrija os erros:

```bash
pnpm lint:fix
```

## Links Úteis

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Zod Validation](https://zod.dev/)
- [Axios Documentation](https://axios-http.com/)

---

**Última atualização:** Janeiro 2025