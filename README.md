# eCommerce Starter · Vue 3 + TypeScript + Vite

Projeto base de e-commerce com **duas telas** (lista e criação de produtos), **componentes de design** (Input, Select, Button), **store com Pinia**, **serviços com Axios** (mock ou API real), **Tailwind + PrimeVue v4** e **testes com Vitest** — inspirado no layout do Mercado Livre (barra amarela, busca, cards).

## ✨ Stack

- **Vue 3** + **TypeScript** (Vite)
- **Vue Router 4**
- **Pinia**
- **TailwindCSS 3**
- **PrimeVue v4** (styled mode, `@primeuix/themes`)
- **Axios** (camada `services/`)
- **ESLint + Prettier**
- **Vitest + Vue Test Utils**

---

## ✅ Pré-requisitos

- Node.js **>= 18** (recomendado 18/20)
- Gerenciador de pacotes: **pnpm** (recomendado) ou npm/yarn
- VS Code com extensão **Vue – Official (Volar)** (desabilite Vetur)

---

## 🚀 Instalação & Rodando local

```bash
# 1) instale as dependências
pnpm i

# 2) (opcional) copie as variáveis de ambiente de exemplo
cp .env.example .env
# edite VITE_API_BASE_URL se tiver uma API real; se deixar vazio, usa mock

# 3) suba o servidor de desenvolvimento
pnpm dev
```

Abra: http://localhost:5173

> **Sem backend?** Tudo bem. A store usa **mocks** por padrão quando `VITE_API_BASE_URL` está vazio.

---

## 🔧 Scripts úteis

```bash
pnpm dev         # modo desenvolvimento
pnpm build       # build de produção (inclui checagem TS)
pnpm preview     # pré-visualizar build
pnpm test        # testes unitários (watch)
pnpm coverage    # rodar testes com coverage
pnpm lint        # eslint
pnpm format      # prettier
```

---

## 🌱 Variáveis de ambiente

`./env.example`
```
VITE_API_BASE_URL=
```

- **VITE_API_BASE_URL**: base da API.  
  - **Vazio** → a store usa **mocks** (`src/mocks/products.ts`).  
  - **Preenchido** → usa os **services Axios** (`src/services/*.ts`).

---

## 🗂️ Estrutura de pastas (resumo)

```
src/
  assets/               # css tailwind, imagens, etc.
  components/
    design/             # Input.vue, Select.vue, Button.vue (átomos estilizados)
    layout/             # AppHeader.vue (barra amarela estilo ML)
    ml/                 # TopBarML.vue, ProductCardML.vue (variações "Mercado Livre")
  mocks/
    products.ts         # mock de 10 produtos
  services/
    http.ts             # axios instance
    products.service.ts # get/create/update/delete
  stores/
    products.ts         # Pinia (mock ou API)
  types/
    product.ts          # tipos do domínio
  views/
    ProductsListView.vue
    ProductCreateView.vue
  router/
    index.ts
  App.vue
  main.ts
```

---

## 🧩 Telas e componentes

- **ProductsListView.vue**
  - Lista de produtos (grid), busca local e suporte a `?q=` (texto) e `?cat=` (slug da categoria) quando usado com o header.
  - Cards com **imagem, preço, %OFF, parcelamento, frete grátis / FULL**.

- **ProductCreateView.vue**
  - Formulário **mock** para criar produto via Pinia (ou via API se configurada).

- **components/design/**
  - **Input.vue** (baseado em PrimeVue InputText; fundo branco no header)
  - **Select.vue** (baseado em PrimeVue Dropdown, com prop `tone="gray|white|default"`; padrão **cinza**)
  - **Button.vue** (baseado em PrimeVue Button)

- **components/layout/AppHeader.vue**
  - Barra amarela, **logo “-logo-”**, **busca branca**, categorias usando **vue-router** com query (`/products?q=&cat=`).

---

## 🌐 Services & Store

- `services/http.ts`: instancia do Axios com `baseURL` = `VITE_API_BASE_URL`.
- `services/products.service.ts`: `getProducts`, `createProduct`, `updateProduct`, `deleteProduct`.
- `stores/products.ts`:
  - Se **tem** `VITE_API_BASE_URL`: chama **services**.
  - Se **não tem**: usa **mock**.
  - Ações: `fetchAll()`, `create()` (alias `add()`), `update()`, `remove()`.

---

## 🎨 Tailwind & PrimeVue (v4)

- **Tailwind** importado em `src/assets/tailwind.css`:
  ```css
  @tailwind base;
  @tailwind components;
  @tailwind utilities;
  ```

- **PrimeVue v4 (Styled Mode)** com **Aura**:
  ```bash
  pnpm add primevue primeicons @primeuix/themes
  ```

  ```ts
  // src/main.ts
  import PrimeVue from 'primevue/config'
  import Aura from '@primeuix/themes/aura'
  app.use(PrimeVue, { theme: { preset: Aura } })
  ```

---

## 🧪 Testes (Vitest)

Exemplos em `tests/unit/` (adicione conforme necessidade):
- `products.store.spec.ts`: carrega mock e cria item.

Rodar:
```bash
pnpm test        # watch
pnpm coverage    # relatório de cobertura
```

---

## 🧭 Router & Alias

- Alias `@` → `src/` no `vite.config.ts`:
  ```ts
  import { fileURLToPath, URL } from 'node:url'
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } }
  ```

- **TypeScript** (`tsconfig.json`) recomendação:
  ```json
  {
    "compilerOptions": {
      "target": "ES2020",
      "module": "ESNext",
      "moduleResolution": "Bundler",
      "lib": ["ES2020", "DOM", "DOM.Iterable"],
      "paths": { "@/*": ["src/*"] },
      "strict": true,
      "noEmit": true
    },
    "include": ["src/**/*.ts","src/**/*.d.ts","src/**/*.vue","tests/**/*.ts"]
  }
  ```

- **Shims/Env** (`src/env.d.ts`) para reconhecer `.vue` e `import.meta`:
  ```ts
  /// <reference types="vite/client" />
  declare module '*.vue' {
    import type { DefineComponent } from 'vue'
    const component: DefineComponent<{}, {}, any>
    export default component
  }
  ```

---

## 🆘 Troubleshooting rápido

- **`import.meta` não permitido** → configure `"module": "ESNext"` e `"moduleResolution": "Bundler"` no `tsconfig.json`.
- **Alias `@` não funciona** → confira o `vite.config.ts` (alias) e o `tsconfig.json` (paths).
- **"Cannot find module '*.vue'"** → crie `src/env.d.ts` conforme acima.
- **PrimeVue tema** → instale `@primeuix/themes` e use o preset **Aura** em `main.ts`.
- **Busca branca / Select cinza** → `Input.vue` deve aplicar bg **white**; `Select.vue` aceita `tone="gray"` (padrão), `tone="white"` ou `default`.

---

## 🗺️ Roadmap (sugestões)

- Ordenação com `?sort=` (Mais relevantes, menor/maior preço)
- Filtros avançados (preço, frete grátis, FULL)
- Paginação / Infinite scroll
- Dark mode via tokens Tailwind
- Testes de componentes
- Integração com API real (Fastify/Nest/Express)

---

## 📄 Licença

MIT — sinta-se à vontade para usar e adaptar.
