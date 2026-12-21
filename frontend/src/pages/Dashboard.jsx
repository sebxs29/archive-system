import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import storeAuth from '../store/storeAuth'
import storeProfile from '../store/storeProfile'
import { CardProfile } from '../components/profile/CardProfile'
import FormProfile from '../components/profile/FormProfile'
import FormPassword from '../components/profile/FormPassword'

export const Dashboard = () => {
    const usuario = storeAuth((state) => state.usuario)
    const clearAuth = storeAuth((state) => state.clearAuth)
    const { profile, clearUser } = storeProfile()
    const navigate = useNavigate()

    useEffect(() => {
        profile()
    }, [])

    const handleLogout = () => {
        clearAuth()
        clearUser()
        navigate('/login', { replace: true })
    }

    return (
        <main className="relative isolate min-h-screen overflow-hidden bg-gradient-to-br from-red-950 via-red-800 to-rose-600 px-4 py-8 sm:px-6 sm:py-10">
            <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-rose-400/20 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-20 h-96 w-96 rounded-full bg-red-400/20 blur-3xl" />

            <div className="relative z-10 mx-auto max-w-7xl">
                <header className="mb-8 flex flex-col gap-5 border-b border-white/15 pb-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-red-200/80">
                            Archive System
                        </p>
                        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Dashboard</h1>
                        <p className="mt-2 text-red-100/80">
                            Bienvenido, {usuario?.nombre} {usuario?.apellido}
                        </p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="inline-flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-red-500 to-rose-600 px-5 py-3 font-semibold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:from-red-600 hover:to-rose-700 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2 focus:ring-offset-red-900 sm:w-auto"
                    >
                        Cerrar sesión
                    </button>
                </header>

                <section aria-label="Perfil de usuario" className="grid items-start gap-6 lg:grid-cols-[0.85fr_1.15fr]">
                    <CardProfile />
                    <div>
                        <FormProfile/>
                        <FormPassword/>
                    </div>
                </section>
            </div>
        </main>
    )
}