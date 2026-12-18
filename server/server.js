
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import enquiryRoutes from './routes/enquiryRoutes.js'
import cookieParser from 'cookie-parser'
import adminRoutes from './routes/adminRoutes.js'
import adminEnquiryRoutes from './routes/adminEnquiryRoutes.js'

dotenv.config()

const app = express()

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))

app.use(express.json())
app.use(cookieParser())

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Ekostay backend is running!'
  })
})

app.use('/api/enquiries', enquiryRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/admin/enquiries', adminEnquiryRoutes)

const startServer = async () => {
  await connectDB()

  const PORT = process.env.PORT || 5000

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}

startServer()
