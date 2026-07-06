# 🌌 Henrique Vensighem — Portfolio Pessoal

Portfólio criado após os cursos Modern Angular da Loiane e UI for Devs da Alura. Usei isso como base para construir meu próprio projeto, com estilo visual autoral, animações suaves e padrões modernos do Angular.

> Desenvolvido do zero, com personalidade própria e foco em uma experiência visual limpa e fluida.

---

## ✨ Sobre o projeto

Este portfolio é uma aplicação **single page** com navegação por âncoras, animações de entrada, modal de projetos e um visual inspirado em glassmorphism com tema roxo/cósmico.

O objetivo é entregar uma experiência visual elegante, responsiva e fácil de expandir com novos trabalhos.

---

## 🧰 Stack e ferramentas

- **Angular 21** — arquitetura de aplicações modernas
- **TypeScript 5.9** — tipagem segura e manutenção mais fácil
- **Tailwind CSS v4** — utilitários rápidos e estilos reutilizáveis
- **Lucide Angular** — ícones leves e consistentes
- **Angular Animations** — transições e animações de componentes
- **Signals** — reatividade moderna no Angular
- **Intersection Observer** — animações ativadas ao entrar na tela
- **ESBuild / Angular CLI** — build rápido e otimizado

---

## 🚀 Funcionalidades principais

- Página única com seções: **Hero**, **Sobre**, **Skills**, **Experiência**, **Projetos** e **Contato**
- Navegação fixa com rolagem suave e comportamento de active link
- Modal de projetos com galeria de imagem e rolagem interna
- Animações de texto, cards e efeitos de hover
- Parallax de estrelas em segundo plano
- Layout responsivo para desktop e mobile

---

## ✅ Recursos implementados

- **Standalone components** sem NgModules
- **Signal-based state** para reatividade leve
- **Scroll spy** para atualizar o link ativo conforme a seção
- **CSS custom properties** para tema e cores do portfólio
- **Suporte a dispositivos touch** no modal de projetos
- **Boa separação de responsabilidades** entre componentes e estilos

---

## 🧩 Estrutura do projeto

```text
src/
├── app/
│   ├── home/                # Página principal com todas seções
│   │   ├── home.ts          # Lógica do componente e animações
│   │   ├── home.html        # Template das seções
│   │   ├── home.css         # Estilos e animações específicas
│   ├── contato/             # Componente de contato
│   ├── footer/              # Rodapé
│   ├── app.html             # Template raiz com navbar e router-outlet
│   ├── app.ts               # Componente raiz com scroll spy
│   ├── app.routes.ts        # Rotas do app
│   └── app.config.ts        # Configuração da aplicação
├── public/                  # Imagens, ícones e assets públicos
├── styles.css               # Estilos globais e variáveis CSS
└── index.html               # Ponto de entrada HTML
```

---

## 🖥️ Como usar

### Pré-requisitos
- Node.js 20.x ou superior
- npm 10.x ou superior

### Instalação

```bash
npm install
```

### Rodar em desenvolvimento

```bash
npm start
```

Abra o navegador em `http://localhost:4200/`.

---



## 📌 Observações finais

- O portfolio está pensado para receber novos projetos com facilidade.
- Assim que terminar um trabalho novo, ele será adicionado ao portfólio.
- A estrutura atual permite expandir seções, adicionar filtros e melhorar o modal de projetos.

---


## 🔗 Links

- **GitHub:** [HenriqueVensighem](https://github.com/HenriqueVensighem)
- **LinkedIn:** [Henrique Ferreri](https://www.linkedin.com/in/henrique-ferreri)
- **Email:** henriqueferrer@gmail.com

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- **Angular Team** — For the amazing framework
- **Tailwind CSS** — For the utility-first CSS framework
- **Lucide Icons** — For beautiful, consistent icons
- **Loiane Groner** — For the Modern Angular course
- **Alura** — For the UI for Devs course
- **flo-bit.dev** — Design inspiration for minimalist navbar

---

