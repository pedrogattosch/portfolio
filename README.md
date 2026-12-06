# Portfólio

Portfólio pessoal desenvolvido com React e Vite para apresentar projetos, tecnologias, experiências, certificações, informações de contato e links profissionais.

## Tecnologias

- React
- Vite
- JavaScript
- Tailwind CSS

## Estrutura

```text
.
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── src
    ├── App.jsx
    ├── App.css
    ├── main.jsx
    ├── assets
    │   ├── icons
    │   └── images
    ├── components
    │   ├── layout
    │   ├── ui
    │   ├── AboutMe.jsx
    │   ├── Certifications.jsx
    │   ├── Contact.jsx
    │   ├── Education.jsx
    │   ├── Experience.jsx
    │   ├── Footer.jsx
    │   ├── Header.jsx
    │   ├── Introduction.jsx
    │   ├── LanguageToggle.jsx
    │   ├── Projects.jsx
    │   ├── RootLayout.jsx
    │   ├── ScrollToTopButton.jsx
    │   ├── Technologies.jsx
    │   └── ThemeToggle.jsx
    ├── contexts
    ├── hooks
    ├── pages
    ├── services
    ├── styles
    └── utils
```

## Seções

- `Introduction`: chat de abertura, em que o visitante pergunta sobre mim. As respostas vêm de `src/services/chat.js`.
- `AboutMe`: trajetória em linha do tempo.
- `Experience`: experiências profissionais, com as métricas de cada entrega.
- `Projects`: o Orquestra em destaque e os demais projetos.
- `Technologies`: habilidades por categoria.
- `Education`: formação acadêmica.
- `Certifications`: certificados.
- `Contact`: links e formulário de contato, no fim da página.
- `Resume`: página de currículo na rota `/curriculo`, montada com os mesmos dados das seções.

O site tem tema escuro e claro e versão em português e inglês.

## Chat

Hoje o chat responde por palavras-chave, com respostas fixas em `src/services/chat.js`. Para ligar um modelo com RAG, troque o corpo de `askPortfolio(question, lang)` por uma chamada à API mantendo a mesma assinatura.

## Execução

Instale as dependências:

```bash
npm install
```

Execute o ambiente de desenvolvimento:

```bash
npm run dev
```

Gere a versão de produção:

```bash
npm run build
```

Execute a validação com ESLint:

```bash
npm run lint
```
