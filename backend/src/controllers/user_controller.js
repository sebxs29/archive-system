import mongoose from 'mongoose'
import User from '../models/User.js'
import { sendMailToRegister, sendMailToRecoveryPassword } from '../helpers/sendMail.js'
import { crearTokenJWT } from '../middlewares/JWT.js'

const registro = async (req, res) => {
    const { nombre, apellido, direccion, celular, email, password } = req.body

    if (!nombre || !apellido || !direccion || !celular || !email || !password) {
        return res.status(400).json({ msg: 'Faltan datos por completar' })
    }

    try {
        const existeUsuario = await User.findOne({ email })

        if (existeUsuario) {
            return res.status(400).json({ msg: 'El correo ya está registrado' })
        }

        const user = new User(req.body)

        user.password = await user.encryptPassword(password)
        user.token = user.createToken()

        await sendMailToRegister(user.email, user.token)
        await user.save()

        res.status(201).json({ msg: 'Usuario registrado correctamente, revisa tu correo para confirmar tu cuenta' })
    } catch (error) {
        console.error(error)
        res.status(500).json({ msg: 'Error del servidor' })
    }
}

const confirmarMail = async (req, res) => {
    const { token } = req.params

    try {
        const user = await User.findOne({ token })

        if (!user) {
            return res.redirect(`${process.env.URL_FRONTEND}confirmacion?estado=error`)
        }

        user.token = ''
        user.confirmEmail = true

        await user.save()

        res.redirect(`${process.env.URL_FRONTEND}confirmacion?estado=exito`)
    } catch (error) {
        console.error(error)
        res.status(500).json({ msg: 'Error del servidor' })
    }
}

const recuperarPassword = async (req, res) => {
    const { email } = req.body

    if (!email) {
        return res.status(400).json({ msg: 'El correo es obligatorio' })
    }

    try {
        const user = await User.findOne({ email })

        if (!user) {
            return res.status(404).json({ msg: 'No existe una cuenta con este correo' })
        }

        if (!user.confirmEmail) {
            return res.status(403).json({ msg: 'Tu cuenta no ha sido confirmada' })
        }

        user.token = user.createToken()

        await sendMailToRecoveryPassword(user.email, user.token)
        await user.save()

        res.json({ msg: 'Revisa tu correo para recuperar tu contraseña' })
    } catch (error) {
        console.error(error)
        res.status(500).json({ msg: 'Error del servidor' })
    }
}

const comprobarTokenPassword = async (req, res) => {
    const { token } = req.params

    try {
        const user = await User.findOne({ token })

        if (!user) {
            return res.status(404).json({ msg: 'Token no válido' })
        }

        res.json({ msg: 'Token válido, ingresa la nueva contraseña' })
    } catch (error) {
        console.error(error)
        res.status(500).json({ msg: 'Error del servidor' })
    }
}

const crearNuevoPassword = async (req, res) => {
    const { token } = req.params
    const { password, confirmpassword } = req.body

    if (!password || !confirmpassword) {
        return res.status(400).json({ msg: 'Todos los campos son obligatorios' })
    }

    if (password.length < 8) {
        return res.status(400).json({ msg: "La contraseña debe tener al menos 8 caracteres"})
    }

    if (password !== confirmpassword) {
        return res.status(400).json({ msg: 'Las contraseñas no coinciden' })
    }

    try {
        const user = await User.findOne({ token })

        if (!user) {
            return res.status(404).json({ msg: 'Token no válido' })
        }

        // NUEVA CONTRASEÑA != ACTUAL CONTRASEÑA
        const mismaPassword = await user.matchPassword(password)
        if (mismaPassword) {
            return res.status(400).json({ msg: "La nueva contraseña no puede ser igual a la anterior"})
        }

        user.password = await user.encryptPassword(password)
        user.token = ''

        await user.save()

        res.json({ msg: 'Contraseña actualizada correctamente' })
    } catch (error) {
        console.error(error)
        res.status(500).json({ msg: 'Error del servidor' })
    }
}

const login = async (req, res) => {
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({ msg: 'Todos los campos son obligatorios' })
    }

    try {
        const user = await User.findOne({ email })

        if (!user) {
            return res.status(404).json({ msg: 'El usuario no existe' })
        }

        if (!user.confirmEmail) {
            return res.status(403).json({ msg: 'Tu cuenta no ha sido confirmada' })
        }

        if (!(await user.matchPassword(password))) {
            return res.status(401).json({ msg: 'Contraseña incorrecta' })
        }

        if (!user.status) {
            return res.status(403).json({ msg: 'Cuenta desactivada. Contacta al administrador' })
        }

        const token = crearTokenJWT(user._id, user.rol)

        res.json({
            msg: 'Inicio de sesión exitoso',
            token,
            usuario: {
                id: user._id,
                nombre: user.nombre,
                apellido: user.apellido,
                direccion: user.direccion,
                celular: user.celular,
                email: user.email,
                rol: user.rol
            }
        })
    } catch (error) {
        console.error(error)
        res.status(500).json({ msg: 'Error del servidor' })
    }
}

const perfil = (req, res) => {
    const { token, confirmEmail, createdAt, updatedAt, __v, ...user } = req.userHeader._doc

    res.json(user)
}

const actualizarPerfil = async (req, res) => {
    const { id } = req.params

    if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({ msg: 'ID no válido' })
    }

    const { nombre, apellido, direccion, celular, email } = req.body

    try {
        if (email) {
            const existeEmail = await User.findOne({ email })

            if (existeEmail && existeEmail._id.toString() !== id) {
                return res.status(400).json({ msg: 'El correo ya está registrado' })
            }
        }

        const camposActualizados = {}

        if (nombre) camposActualizados.nombre = nombre
        if (apellido) camposActualizados.apellido = apellido
        if (direccion) camposActualizados.direccion = direccion
        if (celular) camposActualizados.celular = celular
        if (email) camposActualizados.email = email

        const user = await User.findByIdAndUpdate(id, camposActualizados, {
            new: true
        })

        if (!user) {
            return res.status(404).json({ msg: 'Usuario no encontrado' })
        }

        res.json({ msg: 'Perfil actualizado correctamente', usuario: user })
    } catch (error) {
        console.error(error)
        res.status(500).json({ msg: 'Error del servidor' })
    }
}

const actualizarPassword = async (req, res) => {
    const { id } = req.params
    const { passwordactual, passwordnuevo } = req.body

    if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({ msg: 'ID no válido' })
    }

    if (!passwordactual || !passwordnuevo) {
        return res.status(400).json({ msg: 'Todos los campos son obligatorios' })
    }

    if (passwordnuevo.length < 8) {
        return res.status(400).json({ msg: "La nueva contraseña debe tener al menos 8 caracteres"})
    }

    try {
        const user = await User.findById(id)

        if (!user) {
            return res.status(404).json({ msg: 'Usuario no encontrado' })
        }

        if (!(await user.matchPassword(passwordactual))) {
            return res.status(401).json({ msg: 'La contraseña actual es incorrecta' })
        }

        // EVITAR REUTILIZAR LA MISMA CONTRASEÑA
        if (await user.matchPassword(passwordnuevo)) {
            return res.status(400).json({ msg: "La nueva contraseña no puede ser igual a la anterior"})
        }

        user.password = await user.encryptPassword(passwordnuevo)

        await user.save()

        res.json({ msg: 'Contraseña actualizada correctamente' })
    } catch (error) {
        console.error(error)
        res.status(500).json({ msg: 'Error del servidor' })
    }
}

export {
    registro,
    confirmarMail,
    recuperarPassword,
    comprobarTokenPassword,
    crearNuevoPassword,
    login,
    perfil,
    actualizarPerfil,
    actualizarPassword
}
