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
        required: true
    },
    celular: {
        type: String,
        required: true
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
        default: true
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
        required: true,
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
    return randomBytes(2).toString('hex').toUpperCase()
}

const User = mongoose.model('User', userSchema)

export default User
