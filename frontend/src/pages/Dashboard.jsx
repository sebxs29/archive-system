import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import storeAuth from '../store/storeAuth'
import storeProfile from '../store/storeProfile'
import { CardProfile } from '../components/profile/CardProfile'
import FormProfile from '../components/profile/FormProfile'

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
        <main className="min-h-screen bg-slate-100 p-6">
            <div className="max-w-5xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
                    <button
                        onClick={handleLogout}
                        className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                    >
                        Cerrar sesión
                    </button>
                </div>

                <h2 className="text-xl mb-6 text-slate-700">
                    Bienvenido, {usuario?.nombre} {usuario?.apellido}
                </h2>

                <div className="grid md:grid-cols-2 gap-6">
                    <CardProfile />
                    <FormProfile />
                </div>
            </div>
        </main>
    )
}