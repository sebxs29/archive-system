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
    <section>
        <div>
            <p>Seguridad</p>
            <h2>Cambiar contraseña</h2>
            <p>Al cambiarla, tu sesión se cerrará y deberás iniciar sesión con la nueva</p>
        </div>

        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="password-actual">Contraseña actual</label>
                <div>
                    <input id="password-actual"
                        type={show.passwordactual ? 'text': 'password'}
                        name="passwordactual"
                        autoComplete="current-password"
                        value={form.passwordactual}
                        onChange={handleChange}
                    />

                    <button
                        type="button"
                        onClick={() => toggleShow('passwordactual')}
                        aria-label={show.passwordactual ? 'Ocultar contraseña' : 'Mostrar contrraseña'}
                    >
                        {show.passwordactual ? <MdVisibilityOff size={20}/> : <MdVisibility size={20}/>}
                    </button>
                </div>

            </div>

            <diV>
                <label htmlFor="password-nuevo">Nueva contraseña</label>
                <div>
                    <input id="password-nuevo"
                    type={show.passwordnuevo ? 'text' : 'password'} 
                    name="passwordnuevo"
                    autoComplete="new-password"
                    value={form.passwordnuevo}
                    onChange={handleChange}
                    />        
                    
                    <button
                        type="button"
                        onClick={() => toggleShow('passwordnuevo')}
                        aria-label={show.passwordnuevo ? 'Ocultar nueva contraseña' :'Mostrar nueva contraseña'}
                    >
                        {show.passwordnuevo ? <MdVisibilityOff size={20} /> : <MdVisibility size={20} />}    
                    </button>        
                </div>

            </diV>

            <div>
                <label htmlFor="password-confirmar">Confirmar nueva contraseña</label>
                <div>
                    <input id="password-confirmar"
                        type={show.confirmarpassword ? 'text' : 'password'}
                        name="confirmarpassword"
                        autoComplete="new-password"
                        value={form.confirmarpassword}
                        onChange={handleChange}
                    />
                    <button
                        type="button"
                        onClick={() => toggleShow('confirmarpassword')}
                        aria-label={show.confirmarpassword ? 'Ocultar confirmar contraseña' : 'Mostrar confirmar contraseña'}
                    >
                        {show.confirmarpassword ? <MdVisibilityOff size={20} /> : <MdVisibility size={20} />}
                    </button>
                </div>

            </div>

            <button type="submit" disabled={loading}>
                {loading ? 'Actualizando...' : 'Actualizar contraseña'}
            </button>
        </form>
    </section>
  )
}

export default FormPassword