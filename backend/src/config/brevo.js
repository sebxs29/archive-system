const sendMail = async (to, subject, html) => {
    try {
        const response = await fetch('https://api.brevo.com/v3/smtp/email', {
            method: 'POST',
            headers: {
                'api-key': process.env.BREVO_API_KEY,
                'Content-Type': 'application/json',
                accept: 'application/json'
            },
            body: JSON.stringify({
                sender: {
                    name: process.env.MAIL_FROM_NAME,
                    email: process.env.MAIL_FROM_EMAIL
                },
                to: [{ email: to }],
                subject,
                htmlContent: html
            }),
            signal: AbortSignal.timeout(10000)
        })

        if (!response.ok) {
            const detalle = await response.text()
            throw new Error(`Brevo respondió ${response.status}: ${detalle}`)
        }

        console.log(`Correo enviado a: ${to}`)
    } catch (error) {
        console.error('Error al enviar correo:', error.message)
        throw error
    }
}

export default sendMail