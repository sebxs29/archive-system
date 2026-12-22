import mongoose from 'mongoose'
import bcryptjs from 'bcryptjs'
import { randomBytes } from 'crypto'

const userSchema = mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    apellido: {
        type: String,
        required: true
    },
    direccion: {
        type: String,
        default: ''        // ya no obligatorio: el admin no lo conoce al crear la cuenta
    },
    celular: {
        type: String,
        default: ''        // ya no obligatorio
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    status: {
        type: Boolean,
        default: true      // false = cuenta desactivada
    },
    token: {
        type: String,
        default: ''
    },
    confirmEmail: {
        type: Boolean,
        default: false
    },
    rol: {
        type: String,
        enum: ['admin', 'usuario'],   // evita valores inválidos
        default: 'usuario'
    }
}, {
    timestamps: true
})

userSchema.methods.encryptPassword = async (password) => {
    const salt = await bcryptjs.genSalt(10)
    const hash = await bcryptjs.hash(password, salt)
    return hash
}

userSchema.methods.matchPassword = async function (password) {
    return await bcryptjs.compare(password, this.password)
}

userSchema.methods.createToken = function () {
    return randomBytes(32).toString('hex')
}

const User = mongoose.model('User', userSchema)

export default User