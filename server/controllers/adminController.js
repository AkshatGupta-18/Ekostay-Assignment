
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import Admin from '../models/Admin.js'

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required.'
      })
    }

    const admin = await Admin.findOne({
      email: email.toLowerCase().trim()
    })

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.'
      })
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      admin.password
    )

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.'
      })
    }

    const token = jwt.sign(
      { id: admin._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    res.cookie('adminToken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000
    })

    res.status(200).json({
      success: true,
      message: 'Admin login successful.',
      data: {
        id: admin._id,
        name: admin.name,
        email: admin.email
      }
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Admin login failed.'
    })
  }
}


export const adminLogout = (req, res) => {
  res.clearCookie('adminToken', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax'
  })
  res.status(200).json({ success: true, message: 'Logged out.' })
}