# 🎹 Leitura de Cifras 🎸

Guia **gamificado** de leitura de cifras para alunos iniciantes do curso básico de **teclado e violão** para igrejas. Visual pixelado, retrofuturista, com neon — como um jogo de fliperama.

## Como funciona o jogo

Cada fase tem uma **lição** curta e depois **8 exercícios** gerados aleatoriamente:

> **Que acorde é esse?**
> &nbsp;&nbsp;&nbsp;&nbsp;**Am**
> `Lá maior` · `Lá menor` · `Mi menor` · `Ré menor`

- Acertou → a barra de energia enche.
- Errou → mensagem de erro.
- No fim, um resumo de acertos e erros.
- **6 ou mais acertos** passam de fase; com 3 erros ou mais, é preciso **tentar novamente**.

| Fase | Conteúdo                                          |
| ---- | ------------------------------------------------- |
| 1    | O que é um acorde + os 7 acordes maiores naturais |
| 2    | Acordes menores                                   |
| 3    | Sustenidos e bemóis                               |
| ⏳   | Em breve: sétimas, nonas, sus, add...             |

## Stack

- [Vite](https://vite.dev) + [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com) — tema neon em `src/styles/index.css`
- [React Router](https://reactrouter.com) (hash router, compatível com GitHub Pages)
- [Zustand](https://zustand.docs.pmnd.rs) — progresso do jogador salvo no navegador
- [Motion](https://motion.dev) — animações
- Fontes pixeladas self-hosted: _Press Start 2P_ e _VT323_ (via Fontsource)
- [Vitest](https://vitest.dev), ESLint e Prettier

## Rodando localmente

Requer **Node 24 LTS** (veja `.nvmrc`; mínimo 22.22).

```bash
npm install
npm run dev        # http://localhost:5173
```

| Comando           | O que faz                   |
| ----------------- | --------------------------- |
| `npm run dev`     | servidor de desenvolvimento |
| `npm run build`   | checa tipos e gera `dist/`  |
| `npm run preview` | serve o build localmente    |
| `npm run test`    | testes em modo watch        |
| `npm run lint`    | ESLint                      |
| `npm run format`  | formata tudo com Prettier   |

> ⚠️ O npm 10.9 (que vem com o Node 23) tem um bug que quebra o `npm install` neste projeto
> (`Cannot read properties of null (reading 'edgesOut')`). Use o Node 24, ou rode `npx npm@11 install`.

## Estrutura

```
src/
├── app/                 # App, rotas e layout raiz
├── components/ui/       # Botões, painéis e barra de progresso pixelados
├── features/
│   ├── chords/          # Modelo de acordes, fases e motor do quiz (com testes)
│   └── progress/        # Progresso do jogador (Zustand + localStorage)
├── pages/               # Telas
└── styles/index.css     # Tema: cores neon, fontes, efeito CRT
```

## Deploy

O workflow `.github/workflows/deploy.yml` publica no **GitHub Pages** a cada push na `main`.
No repositório, ative em **Settings → Pages → Source: GitHub Actions**.
