
import 'dotenv/config'
import bcrypt from 'bcryptjs'
import connectDB from '../config/db.js'
import Admin from '../models/Admin.js'

const createAdmin = async () => {
  try {
    await connectDB()

    const existingAdmin = await Admin.findOne({
      email: process.env.ADMIN_EMAIL
    })

    if (existingAdmin) {
      console.log('Admin account already exists.')
      process.exit(0)
    }

    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      10
    )

    await Admin.create({
      name: 'Ekostay Admin',
      email: process.env.ADMIN_EMAIL,
      password: hashedPassword
    })

    console.log('Admin account created successfully!')
    process.exit(0)
  } catch (error) {
    console.error('Failed to create admin:', error.message)
    process.exit(1)
  }
}

createAdmin()
