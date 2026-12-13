import { Navigate, Outlet} from "react-router";
import storeAuth from "../store/storeAuth";

const PublicRoute = () => {
    // Obtener el token del estado global
    const token = storeAuth((state) => state.token)

    // Si ya existe una sesión, redirigir al inicio, Si no existe una sesión, permitir el acceso
    return token ? <Navigate to="/dashboard" replace/> : <Outlet/>
}

export default PublicRoute