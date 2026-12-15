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
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h2 className="font-black text-2xl mb-4 text-[#193e4b9b]">Actualizar perfil</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Nombre</label>
                    <input type="text" name="nombre" value={form.nombre} onChange={handleChange}
                        className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Apellido</label>
                    <input type="text" name="apellido" value={form.apellido} onChange={handleChange}
                        className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Dirección</label>
                    <input type="text" name="direccion" value={form.direccion} onChange={handleChange}
                        className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Teléfono</label>
                    <input type="text" name="celular" value={form.celular} onChange={handleChange}
                        className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Correo electrónico</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange}
                        className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <input type="submit"
                    className="bg-gray-800 p-2 mt-5 text-slate-300 font-bold rounded-lg hover:bg-gray-600 cursor-pointer transition-all"
                    value="Guardar cambios" />
            </form>
        </div>
    )
}

export default FormProfile