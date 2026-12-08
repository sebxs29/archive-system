import { Link } from 'react-router-dom'

export const Home = () => {
  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-red-950 via-red-800 to-rose-600 px-4 py-10">
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-rose-400/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-20 h-96 w-96 rounded-full bg-red-400/20 blur-3xl" />

      <section className="relative z-10 w-full max-w-md rounded-2xl border border-white/20 bg-white/10 p-6 text-center shadow-2xl backdrop-blur-xl sm:p-8">
        <h1 className="mb-3 text-3xl font-bold text-white">
          Bienvenido a Archive System
        </h1>
        <p className="mb-8 text-red-100/80">
          Inicia sesión o crea una cuenta para continuar.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            to="/login"
            className="w-full rounded-lg bg-gradient-to-r from-red-500 to-rose-600 p-3 font-semibold text-white shadow-lg transition hover:from-red-600 hover:to-rose-700"
          >
            Iniciar sesión
          </Link>
          <Link
            to="/register"
            className="w-full rounded-lg border border-white/30 bg-white/10 p-3 font-semibold text-white transition hover:bg-white/20"
          >
            Registrarse
          </Link>
        </div>
      </section>
    </main>
  )
}
