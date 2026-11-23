import nodemailer from 'nodemailer'

const transport = nodemailer.createTransport({
    host: process.env.HOST_MAILTRAP,
    port: process.env.PORT_MAILTRAP,
    auth: {
        user: process.env.USER_MAILTRAP,
        pass: process.env.PASS_MAILTRAP
    }
})

const sendMail = async (to, subject, html) => {
    try {
        await transport.sendMail({
            from: '"Archive System - Auditoría Interna EPN" <admin@archive-epn.com>',
            to,
            subject,
            html
        })
    } catch (error) {
        console.error(error)
    }
}

export default sendMail
