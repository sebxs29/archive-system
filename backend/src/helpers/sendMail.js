import sendMail from '../config/nodemailer.js'

const sendMailToRegister = async (userMail, token) => {
    const url = `${process.env.URL_BACKEND}confirmar/${token}`

    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2>Archive System - Auditoría Interna EPN</h2>
            <p>Hola, bienvenido al sistema de inventario de expedientes físicos.</p>
            <p>Para confirmar tu cuenta, haz clic en el siguiente enlace:</p>
            <p><a href="${url}" style="background-color: #1d4ed8; color: #ffffff; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Confirmar cuenta</a></p>
            <p>Si no creaste esta cuenta, puedes ignorar este mensaje.</p>
            <p>Tu token de confirmación es: <strong>${token}</strong></p>
        </div>
    `

    await sendMail(userMail, 'Confirmar cuenta - Archive System - Auditoría Interna EPN', html)
}

const sendMailToRecoveryPassword = async (userMail, token) => {
    const url = `${process.env.URL_BACKEND}recuperarpassword/${token}`

    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2>Archive System - Auditoría Interna EPN</h2>
            <p>Hola, recibimos una solicitud para restablecer tu contraseña.</p>
            <p>Para continuar, haz clic en el siguiente enlace:</p>
            <p><a href="${url}" style="background-color: #1d4ed8; color: #ffffff; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Recuperar contraseña</a></p>
            <p>Si no solicitaste el cambio, puedes ignorar este mensaje.</p>
            <p>Tu token de recuperación es: <strong>${token}</strong></p>
        </div>
    `

    await sendMail(userMail, 'Recuperar contraseña - Archive System - Auditoría Interna EPN', html)
}

export {
    sendMailToRegister,
    sendMailToRecoveryPassword
}
