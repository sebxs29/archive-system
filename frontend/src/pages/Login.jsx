import { useState } from "react"
import { MdVisibility, MdVisibilityOff } from "react-icons/md"
import { useForm } from "react-hook-form"
import { useNavigate, Link } from "react-router"
import { useFetch } from "../hooks/useFetch"

import storeAuth from "../store/storeAuth"

const Login = () => {

    const [showPassword, setShowPassword] = useState(false)

    const navigate = useNavigate()
    const { fetchDataBackend, loading } = useFetch()
    const setAuth = storeAuth((state) => state.setAuth)

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm()

    const onSubmit = async (data) => {
        const url = `${import.meta.env.VITE_BACKEND_URL}/usuario/login`
        const response = await fetchDataBackend(url, data, 'POST')

        if (response?.token) {
            setAuth({ token: response.token, usuario : response.usuario })
            navigate('/dashboard')
        }
    }

    return (
        <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-red-950 via-red-800 to-rose-600 px-4 py-10">
            <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-rose-400/20 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-20 h-96 w-96 rounded-full bg-red-400/20 blur-3xl" />

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="relative z-10 w-full max-w-md rounded-2xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
            >
                <h1 className="mb-2 text-3xl font-bold text-white">Iniciar sesión</h1>
                <p className="mb-6 text-red-100/80">Ingresa tus credenciales para continuar.</p>

                <div className="mb-4">
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-red-50">Correo electrónico</label>
                    <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        {...register('email', {
                            required: 'El correo es obligatorio'
                        })}
                        className="w-full rounded-lg border border-white/30 bg-white/10 p-3 text-white placeholder:text-red-100/50 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-400"
                        placeholder="correo@ejemplo.com"
                    />
                    {errors.email && (
                        <p className="mt-1 text-sm text-red-200">{errors.email.message}</p>
                    )}
                </div>

                <div className="mb-2">
                    <label htmlFor="password" className="mb-2 block text-sm font-medium text-red-50">Contraseña</label>
                    <div className="relative">
                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            autoComplete="current-password"
                            {...register('password', {
                                required: 'La contraseña es obligatoria'
                            })}
                            className="w-full rounded-lg border border-white/30 bg-white/10 p-3 pr-10 text-white placeholder:text-red-100/50 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-400"
                            placeholder="Ingresa tu contraseña"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                            className="absolute inset-y-0 right-3 flex items-center text-red-100 transition hover:text-white"
                        >
                            {showPassword ? <MdVisibilityOff size={20} /> : <MdVisibility size={20} />}
                        </button>
                    </div>
                    {errors.password && (
                        <p className="mt-1 text-sm text-red-200">{errors.password.message}</p>
                    )}
                </div>

                <div className="mb-6 text-right">
                    <Link
                        to="/recover-password"
                        className="text-red-200 transition hover:text-white hover:underline"
                    >
                        ¿Olvidaste tu contraseña?
                    </Link>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-gradient-to-r from-red-500 to-rose-600 p-3 font-semibold text-white shadow-lg transition hover:from-red-600 hover:to-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading ? 'Ingresando...' : 'Iniciar sesión'}
                </button>
            </form>
        </main>
    )
}

export default Login