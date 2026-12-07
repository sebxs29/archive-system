// MÓDULOS
import express from 'express'
import 'dotenv/config'
import cors from 'cors' 
import routerUsers from './routers/user_routes.js'

// INICIALIZACIONES
const app = express()

// CONFIGURACIONES

// MIDDLEWARES
app.use(cors()) 
app.use(express.json())

// VARIABLES GLOBALES
app.set("port", process.env.PORT || 3000)

// RUTAS
app.get('/', (req, res) => res.send("Server on"))
app.use('/api', routerUsers)

app.use((req, res) => res.status(404).send("Endpoint no encontrado - 404"))

// EXPORTAR
export default app