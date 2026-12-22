import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const crearTokenJWT = (id, rol) => {
    return jwt.sign({ id, rol }, process.env.JWT_SECRET, {
        expiresIn: '1d'
    })
}

const verificarTokenJWT = async (req, res, next) => {
    const authorization = req.header('Authorization')

    if (!authorization || !authorization.startsWith('Bearer ')) {
        return res.status(401).json({ msg: 'Acceso denegado: token no proporcionado' })
    }

    try {
        const token = authorization.split(' ')[1]

        if (!token) {
            return res.status(401).json({ msg: 'Acceso denegado: token no proporcionado' })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await User.findById(decoded.id).select('-password')

        if (!user) {
            return res.status(401).json({ msg: 'Sesión no válida' })
        }

        if (!user.status) {
            return res.status(401).json({ msg: 'Cuenta desactivada' })
        }

        req.user = user
        req.userHeader = user
        req.id = user._id

        next()
    } catch (error) {
        console.error(error)
        return res.status(401).json({ msg: 'Token inválido o expirado' })
    }
}

export {
    crearTokenJWT,
    verificarTokenJWT
}