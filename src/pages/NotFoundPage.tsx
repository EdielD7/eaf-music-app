import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
      <h1 className="text-glow-pink font-pixel text-2xl">GAME OVER</h1>
      <p className="text-2xl">Essa página não existe.</p>
      <Link to="/" className="text-glow-cyan font-pixel text-xs underline underline-offset-8">
        VOLTAR AO MENU
      </Link>
    </div>
  )
}
