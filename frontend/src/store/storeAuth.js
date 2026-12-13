import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const storeAuth = create(
    persist(
        (set) => ({
            token: null,
            usuario: null, // { _id, nombre, apellido, email, rol }

            // INICIAR SESIÓN
            setAuth: ({ token, usuario}) => set({ token, usuario}),

            // CERRAR SESIÓN
            clearAuth: () => set({ token: null, usuario: null})
        }),
        {
            name: 'auth-storage' // clave en localStorage
        }
    )
)
export default storeAuth