import express from 'express'
import authenticate from './middlewares/authenticate.js'
import log from './middlewares/logger.js'
import messagesRoutes from './routes/api/V1/messages.js'
import adminRoutes from './routes/api/V1/admin.js'
import authRoutes from './routes/api/V1/auth.js'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import cors from 'cors'

dotenv.config()

mongoose.connect(process.env.MONGODB)
  .then(() => {
    console.log('Connected to MongoDB')
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err)
  })

const app = express()

app.set('trust proxy', 1)

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}))

app.use(log)
app.use(express.json())

app.use('/api/v1/messages', messagesRoutes)
app.use('/api/v1/admin', authenticate, adminRoutes)
app.use('/api/v1/auth', authRoutes)

export default app