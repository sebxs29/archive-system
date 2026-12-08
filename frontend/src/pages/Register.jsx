import { useState } from "react"
import { MdVisibility, MdVisibilityOff } from "react-icons/md"
import { Link, useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { ToastContainer } from 'react-toastify'
import { useFetch } from "../hooks/useFetch"

export const Register = () => {
    const [showPassword, setShowPassword] = useState(false)
    const navigate = useNavigate()

    const { register, handleSubmit, formState: { errors }, reset } = useForm()

    const { fetchDataBackend, loading } = useFetch()

    const registerUser = async (dataForm) => {
        
       const url = `${import.meta.env.VITE_BACKEND_URL}/registro`
        const response = await fetchDataBackend(url, dataForm, "POST")

       
        if (response) {
            reset()
            setTimeout(() => {
                navigate("/login")
            }, 2000)
        }
    }

    return (
        <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-red-950 via-red-800 to-rose-600 px-4 py-10">
            <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-rose-400/20 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-20 h-96 w-96 rounded-full bg-red-400/20 blur-3xl" />
            <ToastContainer />

            <section className="relative z-10 w-full max-w-md rounded-2xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
                <h1 className="mb-2 text-center text-3xl font-bold text-white">Bienvenido(a)</h1>
                <p className="my-4 text-center text-sm text-red-100/80">Por favor ingresa tus datos</p>

                <form onSubmit={handleSubmit(registerUser)}>
                    <div className="mb-3">
                        <label htmlFor="nombre" className="mb-2 block text-sm font-medium text-red-50">Nombre</label>
                        <input id="nombre" type="text" placeholder="Ingresa tu nombre"
                            className="w-full rounded-lg border border-white/30 bg-white/10 p-3 text-white placeholder:text-red-100/50 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-400"
                            {...register("nombre", { required: "El nombre es obligatorio" })}
                        />
                        {errors.nombre && <p className="mt-1 text-sm text-red-200">{errors.nombre.message}</p>}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="apellido" className="mb-2 block text-sm font-medium text-red-50">Apellido</label>
                        <input id="apellido" type="text" placeholder="Ingresa tu apellido"
                            className="w-full rounded-lg border border-white/30 bg-white/10 p-3 text-white placeholder:text-red-100/50 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-400"
                            {...register("apellido", { required: "El apellido es obligatorio" })}
                        />
                        {errors.apellido && <p className="mt-1 text-sm text-red-200">{errors.apellido.message}</p>}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="direccion" className="mb-2 block text-sm font-medium text-red-50">Dirección</label>
                        <input id="direccion" type="text" placeholder="Ingresa tu dirección de domicilio"
                            className="w-full rounded-lg border border-white/30 bg-white/10 p-3 text-white placeholder:text-red-100/50 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-400"
                            {...register("direccion", { required: "La dirección es obligatoria" })}
                        />
                        {errors.direccion && <p className="mt-1 text-sm text-red-200">{errors.direccion.message}</p>}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="celular" className="mb-2 block text-sm font-medium text-red-50">Celular</label>
                        <input id="celular" type="text" inputMode="tel" placeholder="Ingresa tu celular"
                            className="w-full rounded-lg border border-white/30 bg-white/10 p-3 text-white placeholder:text-red-100/50 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-400"
                            {...register("celular", { required: "El celular es obligatorio" })}
                        />
                        {errors.celular && <p className="mt-1 text-sm text-red-200">{errors.celular.message}</p>}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="email" className="mb-2 block text-sm font-medium text-red-50">Correo electrónico</label>
                        <input id="email" type="email" autoComplete="email" placeholder="Ingresa tu correo electrónico"
                            className="w-full rounded-lg border border-white/30 bg-white/10 p-3 text-white placeholder:text-red-100/50 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-400"
                            {...register("email", {
                                required: "El correo es obligatorio",
                                pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: "Correo inválido"
                                }
                            })}
                        />
                        {errors.email && <p className="mt-1 text-sm text-red-200">{errors.email.message}</p>}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="password" className="mb-2 block text-sm font-medium text-red-50">Contraseña</label>
                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="************"
                                autoComplete="new-password"
                                className="w-full rounded-lg border border-white/30 bg-white/10 p-3 pr-10 text-white placeholder:text-red-100/50 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-400"
                                {...register("password", {
                                    required: "La contraseña es obligatoria",
                                    minLength: { value: 6, message: "Mínimo 6 caracteres" }
                                })}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute inset-y-0 right-3 flex items-center text-red-100 transition hover:text-white"
                            >
                                {showPassword ? <MdVisibilityOff size={20} /> : <MdVisibility size={20} />}
                            </button>
                        </div>
                        {errors.password && <p className="mt-1 text-sm text-red-200">{errors.password.message}</p>}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-2 w-full rounded-lg bg-gradient-to-r from-red-500 to-rose-600 p-3 font-semibold text-white shadow-lg transition hover:from-red-600 hover:to-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? "Registrando..." : "Registrarse"}
                    </button>
                </form>

                <div className="mt-5 text-center text-sm">
                    <p className="text-red-100/80">
                        ¿Ya tienes cuenta?{' '}
                        <Link to="/login" className="text-red-200 transition hover:text-white hover:underline">
                            Inicia sesión
                        </Link>
                    </p>
                </div>
            </section>
        </main>
    )
}