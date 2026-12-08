import nodemailer from 'nodemailer'

const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
})

const sendMail = async (to, subject, html) => {
    try {
        await transport.sendMail({
            from: process.env.MAIL_FROM,
            to,
            subject,
            html
        })

        console.log(`Correo enviado a: ${to}`)
    } catch (error) {
        console.error('Error al enviar correo:', error.message)
        throw error
    }
}

export default sendMail
