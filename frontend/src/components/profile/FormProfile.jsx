import { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import axios from 'axios'
import storeAuth from '../../store/storeAuth'
import storeProfile from '../../store/storeProfile'

const FormProfile = () => {
    const { user, profile } = storeProfile()
    const token = storeAuth((s) => s.token)
    const usuarioAuth = storeAuth((s) => s.usuario)

    const [form, setForm] = useState({
        nombre: '', apellido: '', direccion: '', celular: '', email: ''
    })

    useEffect(() => {
        if (user) {
            setForm({
                nombre: user.nombre || '',
                apellido: user.apellido || '',
                direccion: user.direccion || '',
                celular: user.celular || '',
                email: user.email || ''
            })
        }
    }, [user])

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const id = usuarioAuth?._id || user?._id
        if (!id) return toast.error('No se encontró el ID del usuario')

        try {
            const url = `${import.meta.env.VITE_BACKEND_URL}/actualizarperfil/${id}`
            const { data } = await axios.put(url, form, {
                headers: { Authorization: `Bearer ${token}` }
            })
            toast.success(data.msg || 'Perfil actualizado')
            await profile()
        } catch (error) {
            toast.error(error.response?.data?.msg || 'Error al actualizar')
        }
    }

    return (
        <section className="rounded-2xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="mb-6">
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-red-200/80">Tu cuenta</p>
                <h2 className="text-2xl font-bold text-white">Actualizar perfil</h2>
                <p className="mt-2 text-sm text-red-100/75">Mantén tus datos personales actualizados.</p>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="grid gap-x-5 sm:grid-cols-2">
                    <div className="mb-5">
                        <label htmlFor="profile-nombre" className="mb-2 block text-sm font-medium text-red-50">Nombre</label>
                        <input id="profile-nombre" type="text" name="nombre" value={form.nombre} onChange={handleChange}
                            className="w-full rounded-lg border border-white/30 bg-white/10 p-3 text-white placeholder:text-red-100/50 transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-400" />
                    </div>
                    <div className="mb-5">
                        <label htmlFor="profile-apellido" className="mb-2 block text-sm font-medium text-red-50">Apellido</label>
                        <input id="profile-apellido" type="text" name="apellido" value={form.apellido} onChange={handleChange}
                            className="w-full rounded-lg border border-white/30 bg-white/10 p-3 text-white placeholder:text-red-100/50 transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-400" />
                    </div>
                    <div className="mb-5 sm:col-span-2">
                        <label htmlFor="profile-direccion" className="mb-2 block text-sm font-medium text-red-50">Dirección</label>
                        <input id="profile-direccion" type="text" name="direccion" value={form.direccion} onChange={handleChange}
                            className="w-full rounded-lg border border-white/30 bg-white/10 p-3 text-white placeholder:text-red-100/50 transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-400" />
                    </div>
                    <div className="mb-5">
                        <label htmlFor="profile-celular" className="mb-2 block text-sm font-medium text-red-50">Teléfono</label>
                        <input id="profile-celular" type="text" name="celular" value={form.celular} onChange={handleChange}
                            className="w-full rounded-lg border border-white/30 bg-white/10 p-3 text-white placeholder:text-red-100/50 transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-400" />
                    </div>
                    <div className="mb-5 sm:col-span-2">
                        <label htmlFor="profile-email" className="mb-2 block text-sm font-medium text-red-50">Correo electrónico</label>
                        <input id="profile-email" type="email" name="email" value={form.email} onChange={handleChange}
                            className="w-full rounded-lg border border-white/30 bg-white/10 p-3 text-white placeholder:text-red-100/50 transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-400" />
                    </div>
                </div>
                <input type="submit"
                    className="mt-2 w-full cursor-pointer rounded-lg bg-gradient-to-r from-red-500 to-rose-600 p-3 font-semibold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:from-red-600 hover:to-rose-700 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2 focus:ring-offset-red-900 sm:w-auto sm:px-8"
                    value="Guardar cambios" />
            </form>
        </section>
    )
}

export default FormProfile