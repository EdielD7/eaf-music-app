# Leitura de Cifras — contexto do projeto

Jogo web educativo para ensinar alunos **iniciantes** (curso básico de teclado e violão para igrejas) a ler cifras. Todo o texto da interface é em **português do Brasil**, simples e encorajador.

## Visão do produto (construída em capítulos)

- **Menu inicial** estilo jogo: pixelado, cores retrofuturistas, neon.
- **Fases**, cada uma com lição + 8 exercícios aleatórios:
  1. O que é acorde + 7 acordes maiores naturais (C D E F G A B)
  2. Acordes menores
  3. Sustenidos e bemóis
  4. Quadro "Em breve" (sétimas, nonas, sus, add...)
- **Exercício**: título "Que acorde é esse?", o acorde bem grande no centro, 4 alternativas aleatórias embaixo. Acerto enche a barra; erro mostra mensagem de erro.
- **Fim da rodada**: resumo de acertos/erros. ≥ 6 acertos → próxima fase; senão → "Tentar novamente".

## Onde estão as coisas

- Regras do quiz e lista de fases: `src/features/chords/phases.ts` (`QUIZ_RULES`, `PHASES`)
- Modelo/nomes dos acordes: `src/features/chords/chords.ts`
- Geração das perguntas e resumo: `src/features/chords/quiz.ts` (+ `quiz.test.ts`)
- Progresso salvo: `src/features/progress/progressStore.ts`
- Tokens visuais (cores `neon-*`/`night-*`, fontes `font-pixel`/`font-terminal`): `src/styles/index.css`

## Convenções

- Vite + React 19 + TypeScript estrito + Tailwind v4; alias `@/` → `src/`.
- Hash router (GitHub Pages). Deploy via GitHub Actions.
- Antes de concluir: `npm run lint`, `npm run test:run`, `npm run build`, `npm run format:check`.
- Mobile-first: testar em 375px de largura.
