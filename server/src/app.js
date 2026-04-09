import express from 'express'
import http from 'http'
import path from 'path'
import { fileURLToPath } from 'url'
import { Server } from 'socket.io'

const app = express()
const PORT = process.env.PORT || 3000

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const publicPath = path.resolve(__dirname, '../../client/public')

app.use(express.static(publicPath))

const server = http.createServer(app)
const io = new Server(server)

io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`)

    socket.on('chat message', (message) => {
        const text = String(message).trim()

        if (!text) {
            socket.emit('message received', {
                status: 'error',
                text: 'Empty message was not sent'
            })
            return
        }

        console.log(`Message received: ${text}`)
        socket.emit('message received', {
            status: 'success',
            text: `Server received: ${text}`
        })
    })

    socket.on('disconnect', () => {
        console.log(`User disconnected: ${socket.id}`)
    })
})

server.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`)
})
