import { create } from 'zustand'
import axios from 'axios'
import storeAuth from './storeAuth'

const storeProfile = create((set) => ({
    user: null,
    loadingProfile: false,

    clearUser: () => set({ user: null }),

    profile: async () => {
        const token = storeAuth.getState().token
        set({ loadingProfile: true })
        try {
            const url = `${import.meta.env.VITE_BACKEND_URL}/perfil`
            const { data } = await axios.get(url, {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                }
            })
            set({ user: data })
            return data
        } catch (error) {
            console.error(error)
            return null
        } finally {
            set({ loadingProfile: false })
        }
    }
}))

export default storeProfile