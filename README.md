# Netflix Clone

Projeto de estudo para desenvolver uma interface inspirada em serviços de streaming, usando React. A aplicação está em desenvolvimento e serve como espaço para praticar componentes, estado e integração com serviços.

> Este é um projeto educacional independente, sem vínculo oficial com a Netflix.

**🔗 Site no ar: https://phelipe2k.github.io/Netflix-clone/**

Para testar, clique em **Entrar → Assine agora** e crie uma conta com qualquer email e uma senha de pelo menos 6 caracteres (não há verificação de email).

## Status

Funcionalidades:

- Tela inicial (landing) com campo de email e botão "Entrar".
- Login e cadastro com email e senha via Firebase Authentication.
- Rotas protegidas com React Router: sem login, só a landing fica acessível.
- Estado do usuário no Redux, sincronizado com `onAuthStateChanged`.
- Home com barra de navegação que escurece no scroll, banner com destaque aleatório e fileiras de filmes por categoria (API do TMDB).
- Tela de perfil com email, escolha de plano (apenas ilustrativa, salva no navegador) e botão de sair.

## Tecnologias

- React 19
- Vite 8
- React Router
- Redux Toolkit e React Redux
- Firebase Authentication
- API do TMDB
- ESLint

## Requisitos

- Node.js em uma versão compatível com Vite 8.
- npm.

## Como executar

Na pasta do projeto, instale as dependências:

```bash
npm ci
```

Configure as integrações:

1. **TMDB (catálogo):** copie `.env.example` para `.env.local` e preencha `VITE_TMDB_API_KEY` com a sua chave (conta gratuita em themoviedb.org → Configurações → API). Sem a chave, o app funciona, mas o catálogo fica vazio.
2. **Firebase (login):** no console do Firebase, em Authentication → Sign-in method, ative o provedor **Email/senha**.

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
| `npm run deploy` | Gera o build e publica no GitHub Pages (branch `gh-pages`). |

## Deploy

O site é publicado no GitHub Pages a partir da branch `gh-pages`. Para atualizar o site depois de mudar o código, rode na pasta do projeto:

```bash
npm run deploy
```

O build usa a chave do `.env.local`. Como o app roda inteiro no navegador, a chave do TMDB fica visível no JavaScript publicado; use apenas a chave de leitura gratuita do TMDB.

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
│   ├── tmdb.js
│   └── userSlice.js
├── screens/
│   ├── LoginScreen.jsx
│   ├── ProfileScreen.jsx
│   └── SignInScreen.jsx
├── App.jsx
├── Banner.jsx
├── HomeScreen.jsx
├── Nav.jsx
├── Row.jsx
└── main.jsx
```

Imagens armazenadas em `public/` são acessadas a partir da raiz do site. Por exemplo, `public/assets/logo.png` é referenciada no código como `/assets/logo.png`.
