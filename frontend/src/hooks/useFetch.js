
import axios from 'axios'
import { toast } from 'react-toastify'
import { useState } from 'react'

// HOOK PERSONALIZADO
export function useFetch() {

    // CREAR EL LOADING
    const [loading, setLoading] = useState(false)

    const fetchDataBackend = async (
        url,
        data = null,
        method = "GET",
        headers = {}
    ) => {

        const loadingToast = toast.loading("Procesando solicitud")
        setLoading(true)

        try {
            const response = await axios({
                method,
                url,
                headers: {
                    "Content-Type": "application/json",
                    ...headers,
                },
                data
            })

            toast.dismiss(loadingToast)

            if (response.data?.msg) {
                toast.success(response.data.msg)
            }

            return response.data

        } catch (error) {

            toast.dismiss(loadingToast)

            toast.error(
                error.response?.data?.msg ||
                "Ocurrió un error inesperado"
            )

            console.error(error)
            return null

        } finally {
            setLoading(false)
        }
    }

    return { fetchDataBackend, loading }
}
