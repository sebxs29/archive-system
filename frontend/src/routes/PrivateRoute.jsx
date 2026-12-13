import { Navigate, Outlet } from 'react-router'
import storeAuth from '../store/storeAuth'

const PrivateRoute = () => {
    // Obtener el token del estado global
    const token = storeAuth((state) => state.token)

    // Si no existe una sesión, redirigir al login, Si existe una sesión, permitir el acceso
    return token ? <Outlet /> : <Navigate to="/login" replace />
}

export default PrivateRoute