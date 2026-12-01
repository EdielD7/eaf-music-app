import { createHashRouter } from 'react-router'
import { RootLayout } from './RootLayout'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'

/*
 * Hash router (#/rota) para funcionar no GitHub Pages sem configuração de
 * servidor. Rotas planejadas para os próximos capítulos:
 *   /                    → menu principal (estilo jogo)
 *   /fase/:phaseId       → lição da fase
 *   /fase/:phaseId/quiz  → 8 exercícios "Que acorde é esse?"
 *   /fase/:phaseId/resultado
 *   /em-breve            → quadro de próximas fases
 */
export const router = createHashRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
