import { Router } from 'express'
import {
    registro,
    confirmarMail,
    recuperarPassword,
    comprobarTokenPassword,
    crearNuevoPassword,
    login,
    perfil,
    actualizarPerfil,
    actualizarPassword
} from '../controllers/user_controller.js'
import { verificarTokenJWT } from '../middlewares/JWT.js'

const routerUsers = Router()

routerUsers.post('/registro', registro)
routerUsers.get('/confirmar/:token', confirmarMail)
routerUsers.post('/recuperarpassword', recuperarPassword)
routerUsers.get('/recuperarpassword/:token', comprobarTokenPassword)
routerUsers.post('/nuevopassword/:token', crearNuevoPassword)
routerUsers.post('/usuario/login', login)
routerUsers.get('/perfil', verificarTokenJWT, perfil)
routerUsers.put('/actualizarperfil/:id', verificarTokenJWT, actualizarPerfil)
routerUsers.put('/actualizarpassword/:id', verificarTokenJWT, actualizarPassword)

export default routerUsers
