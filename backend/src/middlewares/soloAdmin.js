export const soloAdmin = (req, res, next) => {
    if (req.user?.rol !== 'admin') {
        return res.status(403).json({
            msg: 'Acceso denegado: se requieren permisos de administrador'
        })
    }
    next()
}