import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const crearTokenJWT = (id, rol) => {
    return jwt.sign({ id, rol }, process.env.JWT_SECRET, {
        expiresIn: '1d'
    })
}

const verificarTokenJWT = async (req, res, next) => {
    const authorization = req.header('Authorization')

    if (!authorization) {
        return res.status(401).json({ msg: 'No hay token, autorización denegada' })
    }

    try {
        const token = authorization.split(' ')[1]

        if (!token) {
            return res.status(401).json({ msg: 'Token no válido' })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await User.findById(decoded.id)

        if (!user) {
            return res.status(401).json({ msg: 'Usuario no encontrado' })
        }

        if (user.rol !== 'usuario') {
            return res.status(401).json({ msg: 'No tienes permiso para acceder a este recurso' })
        }

        req.userHeader = user

        next()
    } catch (error) {
        console.error(error)
        return res.status(401).json({ msg: 'Token no válido' })
    }
}

export {
    crearTokenJWT,
    verificarTokenJWT
}
