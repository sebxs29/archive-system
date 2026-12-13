import { useNavigate } from 'react-router'
import storeAuth from '../store/storeAuth'

export const Dashboard = () => {
    const usuario = storeAuth((state) => state.usuario)
    const clearAuth = storeAuth((state) => state.clearAuth)
    const navigate = useNavigate()

    const handleLogout = () => {
        clearAuth()
        navigate('/login', { replace: true })
    }

    return (
        <main>
            <h1>Dashboard</h1>
            <h2>Bienvenido, {usuario?.nombre} {usuario?.apellido}</h2>
            <p>Has iniciado sesión correctamente.</p>
            <button type="button" onClick={handleLogout}>Cerrar sesión</button>
        </main>
    )
}