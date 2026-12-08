
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { useFetch } from '../hooks/useFetch'

export const RecoverPassword = () => {
    const { fetchDataBackend, loading } = useFetch()

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm()

    const onSubmit = async (data) => {
        const url = `${import.meta.env.VITE_BACKEND_URL}/recuperarpassword`

        const response = await fetchDataBackend(
            url,
            data,
            'POST'
        )

        if (response) {
            reset()
        }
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
                    Recuperar contraseña
                </h1>

                <p className="mb-6 text-red-100/80">
                    Ingresa tu correo electrónico y te enviaremos
                    un enlace para restablecer tu contraseña.
                </p>

                <div className="mb-6">
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-red-50">
                        Correo electrónico
                    </label>

                    <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        {...register('email', {
                            required: 'El correo es obligatorio'
                        })}
                        placeholder="correo@ejemplo.com"
                        className="w-full rounded-lg border border-white/30 bg-white/10 p-3 text-white placeholder:text-red-100/50 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-400"
                    />

                    {errors.email && (
                        <p className="mt-1 text-sm text-red-200">
                            {errors.email.message}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-gradient-to-r from-red-500 to-rose-600 p-3 font-semibold text-white shadow-lg transition hover:from-red-600 hover:to-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading ? 'Enviando...' : 'Enviar enlace'}
                </button>

                <div className="text-center mt-6">
                    <Link
                        to="/login"
                        className="text-red-200 transition hover:text-white hover:underline"
                    >
                        Volver al inicio de sesión
                    </Link>
                </div>
            </form>
        </main>
    )
}
