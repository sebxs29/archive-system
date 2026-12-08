import mongoose from 'mongoose'

async function connection () {
    try {
        const { connection } = await mongoose.connect(process.env.MONGODB_URI)
        console.log(`Connection to DB on: ${connection.host} - ${connection.name}`)
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}

export default connection