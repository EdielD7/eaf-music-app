import { Outlet } from 'react-router'

export function RootLayout() {
  return (
    <>
      <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-4 py-8 sm:px-6">
        <Outlet />
      </main>
      <div className="crt-overlay" aria-hidden />
    </>
  )
}
