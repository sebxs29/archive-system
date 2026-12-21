import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import axios from "axios";
import storeAuth from "../../store/storeAuth.js";
import storeProfile from "../../store/storeProfile.js";
import { MdVisibility, MdVisibilityOff } from "react-icons/md";

const FormPassword = () => {

    // un solo estado para los 3 ojitos
    const [show, setShow] = useState({
        passwordactual: false,
        passwordnuevo: false,
        confirmarpassword: false
    })

    // invierte solo el campo indicado
    const toggleShow = (campo) => {
        setShow({...show, [campo]: !show[campo]})
    }

    const token = storeAuth((s) => s.token)
    const usuarioAuth = storeAuth((s) => s.usuario)

    const clearAuth = storeAuth((s) => s.clearAuth)

    const { user, clearUser} = storeProfile()

    const navigate = useNavigate()

    // confirmarpassword no se envia al backend
    const [form, setForm] = useState({
        passwordactual: '',
        passwordnuevo: '',
        confirmarpassword: ''
    })

    const [loading, setLoading] = useState(false)

    // e.target.name = "passwordnuevo"
    // e.terget.value = "12345"
    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value})
    }

    const handleSubmit = async (e) => {

        // evita recargar la pagina
        e.preventDefault()

        const { passwordactual, passwordnuevo, confirmarpassword }= form

        // validaciones
        if (!passwordactual || !passwordnuevo || !confirmarpassword) {
            return toast.error('Todos los campos son obligatorios')
        }

        if (passwordnuevo.length < 8) {
            return toast.error('La nueva contraseña debe tener al menos 8 caracteres')
        }

        if (passwordnuevo !== confirmarpassword) {
            return toast.error('Las contraseñas no coinciden')
        }

        // saca el usuario de storeAuth.js o de storeProfile.js
        const id = usuarioAuth?._id || user?._id
        if (!id) return toast.error('No se encontró el ID del usuario')

        try {
            setLoading(true)
            const url = `${import.meta.env.VITE_BACKEND_URL}/actualizarpassword/${id}`

            // token en el header
            const { data } = await axios.put(
                url,
                { passwordactual, passwordnuevo},
                { headers: {Authorization: `Bearer ${token}`}}
            )

            toast.success(data.msg || 'Contraseña actualizada')

            // al cambiar la contraseña de cierra sesión y se limpian los store
            clearAuth()
            clearUser()
            navigate('/login', { replace: true })
        } catch (error) {
            toast.error(error.response?.data?.msg || 'Error al actualizar la contraseña')
        } finally {
            setLoading(false)
        }
    }
    return (
        <section className="mt-6 rounded-2xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="mb-6">
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-red-200/80">
                    Seguridad
                </p>
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Cambiar contraseña
                </h2>
                <p className="mt-2 text-sm leading-6 text-red-100/75">
                    Al cambiarla, tu sesión se cerrará y deberás iniciar sesión con la nueva
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label htmlFor="password-actual" className="mb-2 block text-sm font-medium text-red-50">
                        Contraseña actual
                    </label>
                    <div className="relative">
                        <input id="password-actual"
                            type={show.passwordactual ? 'text': 'password'}
                            name="passwordactual"
                            autoComplete="current-password"
                            value={form.passwordactual}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-white/30 bg-white/10 px-4 py-3.5 pr-12 text-white shadow-inner placeholder:text-red-100/50 transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-400"
                        />
                        <button
                            type="button"
                            onClick={() => toggleShow('passwordactual')}
                            aria-label={show.passwordactual ? 'Ocultar contraseña' : 'Mostrar contrraseña'}
                            className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-red-100/70 transition hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-red-300"
                        >
                            {show.passwordactual ? <MdVisibilityOff size={20}/> : <MdVisibility size={20}/>}
                        </button>
                    </div>
                </div>

                <div>
                    <label htmlFor="password-nuevo" className="mb-2 block text-sm font-medium text-red-50">
                        Nueva contraseña
                    </label>
                    <div className="relative">
                        <input id="password-nuevo"
                            type={show.passwordnuevo ? 'text' : 'password'}
                            name="passwordnuevo"
                            autoComplete="new-password"
                            value={form.passwordnuevo}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-white/30 bg-white/10 px-4 py-3.5 pr-12 text-white shadow-inner placeholder:text-red-100/50 transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-400"
                        />
                        <button
                            type="button"
                            onClick={() => toggleShow('passwordnuevo')}
                            aria-label={show.passwordnuevo ? 'Ocultar nueva contraseña' :'Mostrar nueva contraseña'}
                            className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-red-100/70 transition hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-red-300"
                        >
                            {show.passwordnuevo ? <MdVisibilityOff size={20} /> : <MdVisibility size={20} />}
                        </button>
                    </div>
                </div>

                <div>
                    <label htmlFor="password-confirmar" className="mb-2 block text-sm font-medium text-red-50">
                        Confirmar nueva contraseña
                    </label>
                    <div className="relative">
                        <input id="password-confirmar"
                            type={show.confirmarpassword ? 'text' : 'password'}
                            name="confirmarpassword"
                            autoComplete="new-password"
                            value={form.confirmarpassword}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-white/30 bg-white/10 px-4 py-3.5 pr-12 text-white shadow-inner placeholder:text-red-100/50 transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-400"
                        />
                        <button
                            type="button"
                            onClick={() => toggleShow('confirmarpassword')}
                            aria-label={show.confirmarpassword ? 'Ocultar confirmar contraseña' : 'Mostrar confirmar contraseña'}
                            className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-red-100/70 transition hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-red-300"
                        >
                            {show.confirmarpassword ? <MdVisibilityOff size={20} /> : <MdVisibility size={20} />}
                        </button>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary mt-1"
                >
                    <span className="inline-flex items-center justify-center gap-2">
                        {loading && (
                            <svg
                                aria-hidden="true"
                                className="h-5 w-5 animate-spin"
                                viewBox="0 0 24 24"
                                fill="none"
                            >
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                        )}
                        {loading ? 'Actualizando...' : 'Actualizar contraseña'}
                    </span>
                </button>
            </form>
        </section>
    )
}

export default FormPassword