import { useEffect } from 'react'
import { useSearchParams, Link, useNavigate } from 'react-router'
import { MdCheckCircle, MdErrorOutline } from 'react-icons/md'

export const Confirmacion = () => {
    const [searchParams] = useSearchParams()

    const estado = searchParams.get('estado')

    const confirmado = estado === 'exito'

    const navigate = useNavigate()


    // PARA QUE REDIRIGA AUTOMATICAMENTE
    useEffect(() => {
        if (confirmado) {
            const timer = setTimeout(() => {
                navigate('/login')
            }, 5000)

            return () => clearTimeout(timer)
        }
    }, [confirmado, navigate])

    return (
        <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-red-950 via-red-800 to-rose-600 px-4 py-10">
            <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-rose-400/20 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-20 h-96 w-96 rounded-full bg-red-400/20 blur-3xl" />

            {confirmado ? (
                <section
                    role="status"
                    aria-live="polite"
                    className="relative z-10 w-full max-w-md rounded-2xl border border-white/20 bg-white/10 p-6 text-center shadow-2xl backdrop-blur-xl sm:p-8"
                >
                    <MdCheckCircle aria-hidden="true" className="mx-auto mb-5 text-6xl text-green-300" />
                    <h1 className="mb-3 text-2xl font-bold text-white sm:text-3xl">
                        ¡Correo confirmado correctamente!
                    </h1>
                    <p className="mb-3 text-red-100/80">
                        Tu cuenta ha sido activada. Ya puedes iniciar sesión.
                    </p>
                    <p className="mb-6 text-sm text-red-100/70">
                        Serás redirigido al inicio de sesión en 5 segundos.
                    </p>

                    <Link
                        to="/login"
                        className="inline-flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-red-500 to-rose-600 p-3 font-semibold text-white shadow-lg transition hover:from-red-600 hover:to-rose-700 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2 focus:ring-offset-red-900 sm:w-auto sm:px-8"
                    >
                        Ir al inicio de sesión
                    </Link>
                </section>
            ) : (
                <section
                    role="alert"
                    className="relative z-10 w-full max-w-md rounded-2xl border border-white/20 bg-white/10 p-6 text-center shadow-2xl backdrop-blur-xl sm:p-8"
                >
                    <MdErrorOutline aria-hidden="true" className="mx-auto mb-5 text-6xl text-rose-200" />
                    <h1 className="mb-3 text-2xl font-bold text-white sm:text-3xl">
                        No se pudo confirmar tu correo
                    </h1>
                    <p className="mb-6 text-red-100/80">
                        El enlace no es válido o ha expirado. Intenta registrarte nuevamente o solicita ayuda.
                    </p>

                    <Link
                        to="/register"
                        className="inline-flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-red-500 to-rose-600 p-3 font-semibold text-white shadow-lg transition hover:from-red-600 hover:to-rose-700 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2 focus:ring-offset-red-900 sm:w-auto sm:px-8"
                    >
                        Volver al registro
                    </Link>
                </section>
            )}
        </main>
    )
}
