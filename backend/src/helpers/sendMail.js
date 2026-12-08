import sendMail from '../config/nodemailer.js'

const plantillaCorreo = ({ titulo, mensaje, textoBoton, url, token, aviso }) => `
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${titulo}</title>
    </head>
    <body style="margin: 0; padding: 0; background-color: #450a0a; font-family: Arial, Helvetica, sans-serif;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="#450a0a" style="width: 100%; background-color: #450a0a;">
            <tr>
                <td align="center" style="padding: 32px 16px;">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%; max-width: 600px; background-color: #ffffff; border-radius: 12px; overflow: hidden;">
                        <tr>
                            <td bgcolor="#b91c1c" style="padding: 28px 24px; background-color: #b91c1c; text-align: center;">
                                <div style="color: #ffffff; font-family: Arial, Helvetica, sans-serif; font-size: 28px; font-weight: bold; line-height: 1.3;">Archive System</div>
                                <div style="margin-top: 4px; color: #fecaca; font-family: Arial, Helvetica, sans-serif; font-size: 15px; line-height: 1.5;">Auditoría Interna EPN</div>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding: 32px 28px; color: #374151; font-family: Arial, Helvetica, sans-serif; font-size: 16px; line-height: 1.6;">
                                <h1 style="margin: 0 0 16px; color: #7f1d1d; font-family: Arial, Helvetica, sans-serif; font-size: 24px; line-height: 1.35;">${titulo}</h1>
                                <p style="margin: 0 0 22px; color: #374151; font-family: Arial, Helvetica, sans-serif; font-size: 16px; line-height: 1.6;">${mensaje}</p>
                                <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin: 0 auto 24px;">
                                    <tr>
                                        <td align="center" bgcolor="#dc2626" style="background-color: #dc2626; border-radius: 8px;">
                                            <a href="${url}" style="display: inline-block; padding: 14px 28px; border-radius: 8px; color: #ffffff; font-family: Arial, Helvetica, sans-serif; font-size: 16px; font-weight: bold; line-height: 1.4; text-align: center; text-decoration: none;">${textoBoton}</a>
                                        </td>
                                    </tr>
                                </table>
                                <p style="margin: 0 0 8px; color: #374151; font-family: Arial, Helvetica, sans-serif; font-size: 14px; line-height: 1.6;">Si el botón no funciona, copia y pega este enlace en tu navegador:</p>
                                <p style="margin: 0 0 22px; font-family: Arial, Helvetica, sans-serif; font-size: 14px; line-height: 1.6; word-break: break-all;">
                                    <a href="${url}" style="color: #b91c1c; word-break: break-all;">${url}</a>
                                </p>
                                <p style="margin: 0 0 8px; color: #374151; font-family: Arial, Helvetica, sans-serif; font-size: 14px; line-height: 1.6;">Tu token es:</p>
                                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%; border: 1px solid #fecaca; border-radius: 8px; background-color: #fef2f2;">
                                    <tr>
                                        <td style="padding: 14px 16px; border-radius: 8px; color: #7f1d1d; font-family: 'Courier New', Courier, monospace; font-size: 15px; line-height: 1.6; word-break: break-all;">${token}</td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%; max-width: 600px;">
                        <tr>
                            <td align="center" style="padding: 18px 16px 0; color: #fca5a5; font-family: Arial, Helvetica, sans-serif; font-size: 12px; line-height: 1.6;">
                                <p style="margin: 0 0 6px; color: #fca5a5; font-family: Arial, Helvetica, sans-serif; font-size: 12px; line-height: 1.6;">${aviso}</p>
                                <p style="margin: 0; color: #fca5a5; font-family: Arial, Helvetica, sans-serif; font-size: 12px; line-height: 1.6;">&copy; ${new Date().getFullYear()} Archive System - Auditoría Interna EPN</p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
`

const sendMailToRegister = async (userMail, token) => {
    const url = `${process.env.URL_BACKEND}confirmar/${token}`

    const html = plantillaCorreo({
        titulo: 'Confirma tu cuenta',
        mensaje: 'Hola, bienvenido al sistema de inventario de expedientes físicos. Para confirmar tu cuenta, haz clic en el botón.',
        textoBoton: 'Confirmar cuenta',
        url,
        token,
        aviso: 'Si no creaste esta cuenta, ignora este mensaje.'
    })

    await sendMail(userMail, 'Confirmar cuenta - Archive System - Auditoría Interna EPN', html)
}

const sendMailToRecoveryPassword = async (userMail, token) => {
    const url = `${process.env.URL_FRONTEND}new-password/${token}`

    const html = plantillaCorreo({
        titulo: 'Restablece tu contraseña',
        mensaje: 'Hola, recibimos una solicitud para restablecer tu contraseña. Para continuar, haz clic en el botón.',
        textoBoton: 'Recuperar contraseña',
        url,
        token,
        aviso: 'Si no solicitaste el cambio, ignora este mensaje.'
    })

    await sendMail(userMail, 'Recuperar contraseña - Archive System - Auditoría Interna EPN', html)
}

export {
    sendMailToRegister,
    sendMailToRecoveryPassword
}
