# Netflix Clone

Projeto de estudo para desenvolver uma interface inspirada em serviços de streaming, usando React. A aplicação está em desenvolvimento e serve como espaço para praticar componentes, estado e integração com serviços.

> Este é um projeto educacional independente, sem vínculo oficial com a Netflix.

## Status

Atualmente, o projeto inclui:

- Uma barra de navegação fixa com logo, avatar e transição acionada pelo scroll.
- Uma tela inicial em construção.
- Uma estrutura inicial de estado de usuário com Redux Toolkit.
- Uma configuração inicial do Firebase Authentication, ainda sem fluxo de autenticação conectado à interface.

As áreas de banner e catálogo ainda são pontos de desenvolvimento.

## Tecnologias

- React 19
- Vite 8
- Redux Toolkit e React Redux
- Firebase Authentication
- ESLint

## Requisitos

- Node.js em uma versão compatível com Vite 8.
- npm.

## Como executar

Na pasta do projeto, instale as dependências:

```bash
npm ci
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O Vite mostrará no terminal o endereço local da aplicação.

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento com atualização automática. |
| `npm run build` | Gera a versão de produção em `dist/`. |
| `npm run preview` | Executa localmente uma prévia da versão de produção. |
| `npm run lint` | Analisa o código com ESLint. |

## Estrutura principal

```text
public/
└── assets/
    └── logo.png
src/
├── app/
│   └── store.js
├── features/
│   ├── firebase.js
│   └── userSlice.js
├── App.jsx
├── HomeScreen.jsx
├── Nav.jsx
└── main.jsx
```

Imagens armazenadas em `public/` são acessadas a partir da raiz do site. Por exemplo, `public/assets/logo.png` é referenciada no código como `/assets/logo.png`.
