
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { useFetch } from '../hooks/useFetch'

export const NewPassword = () => {
    const { token } = useParams()
    const navigate = useNavigate()
    const { fetchDataBackend, loading } = useFetch()

    const [tokenStatus, setTokenStatus] = useState('checking')

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors }
    } = useForm()

    const password = watch('password')

    // Comprobar que el token sea válido
    useEffect(() => {
        const comprobarToken = async () => {
            const url = `${import.meta.env.VITE_BACKEND_URL}/recuperarpassword/${token}`

            const response = await fetchDataBackend(url)

            setTokenStatus(response ? 'valid' : 'invalid')
        }

        comprobarToken()
    }, [token])

    // Guardar la nueva contraseña
    const onSubmit = async (data) => {
        const url = `${import.meta.env.VITE_BACKEND_URL}/nuevopassword/${token}`

        const response = await fetchDataBackend(
            url,
            {
                password: data.password,
                confirmpassword: data.confirmpassword
            },
            'POST'
        )

        if (response) {
            navigate('/login')
        }
    }

    if (tokenStatus === 'checking') {
        return (
            <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-red-950 via-red-800 to-rose-600 px-4 py-10">
                <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-rose-400/20 blur-3xl" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-20 h-96 w-96 rounded-full bg-red-400/20 blur-3xl" />
                <section className="relative z-10 w-full max-w-md rounded-2xl border border-white/20 bg-white/10 p-6 text-center shadow-2xl backdrop-blur-xl sm:p-8">
                    <p className="text-red-100/80">Comprobando enlace de recuperación...</p>
                </section>
            </main>
        )
    }

    if (tokenStatus === 'invalid') {
        return (
            <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-red-950 via-red-800 to-rose-600 px-4 py-10">
                <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-rose-400/20 blur-3xl" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-20 h-96 w-96 rounded-full bg-red-400/20 blur-3xl" />
                <section className="relative z-10 w-full max-w-md rounded-2xl border border-white/20 bg-white/10 p-6 text-center shadow-2xl backdrop-blur-xl sm:p-8">
                    <h1 className="mb-3 text-2xl font-bold text-white">
                        Enlace inválido
                    </h1>

                    <p className="mb-5 text-red-100/80">
                        El enlace ha expirado o ya fue utilizado.
                        Solicita una nueva recuperación.
                    </p>

                    <Link
                        to="/recover-password"
                        className="text-red-200 transition hover:text-white hover:underline"
                    >
                        Recuperar contraseña
                    </Link>
                </section>
            </main>
        )
    }

    return (
        <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-red-950 via-red-800 to-rose-600 px-4 py-10">
            <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-rose-400/20 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-20 h-96 w-96 rounded-full bg-red-400/20 blur-3xl" />
            <ToastContainer />

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="relative z-10 w-full max-w-md rounded-2xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
            >
                <h1 className="mb-3 text-3xl font-bold text-white">
                    Nueva contraseña
                </h1>

                <p className="mb-6 text-red-100/80">
                    Ingresa y confirma tu nueva contraseña.
                </p>

                <div className="mb-4">
                    <label htmlFor="password" className="mb-2 block text-sm font-medium text-red-50">
                        Nueva contraseña
                    </label>

                    <input
                        id="password"
                        type="password"
                        autoComplete="new-password"
                        {...register('password', {
                            required: 'La contraseña es obligatoria',
                            minLength: {
                                value: 8,
                                message: 'Debe tener al menos 8 caracteres'
                            }
                        })}
                        className="w-full rounded-lg border border-white/30 bg-white/10 p-3 text-white placeholder:text-red-100/50 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-400"
                        placeholder="Nueva contraseña"
                    />

                    {errors.password && (
                        <p className="mt-1 text-sm text-red-200">
                            {errors.password.message}
                        </p>
                    )}
                </div>

                <div className="mb-6">
                    <label htmlFor="confirmpassword" className="mb-2 block text-sm font-medium text-red-50">
                        Confirmar contraseña
                    </label>

                    <input
                        id="confirmpassword"
                        type="password"
                        autoComplete="new-password"
                        {...register('confirmpassword', {
                            required: 'Debes confirmar tu contraseña',
                            validate: value =>
                                value === password ||
                                'Las contraseñas no coinciden'
                        })}
                        className="w-full rounded-lg border border-white/30 bg-white/10 p-3 text-white placeholder:text-red-100/50 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-400"
                        placeholder="Repite tu contraseña"
                    />

                    {errors.confirmpassword && (
                        <p className="mt-1 text-sm text-red-200">
                            {errors.confirmpassword.message}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-gradient-to-r from-red-500 to-rose-600 p-3 font-semibold text-white shadow-lg transition hover:from-red-600 hover:to-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading ? 'Guardando...' : 'Cambiar contraseña'}
                </button>
            </form>
        </main>
    )
}
