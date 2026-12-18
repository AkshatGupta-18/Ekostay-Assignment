
import express from 'express'
import { adminLogin, adminLogout } from '../controllers/adminController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/login', adminLogin)
router.get('/me', protect, (req, res) => {
  res.json({
    success: true,
    data: { id: req.admin._id, name: req.admin.name, email: req.admin.email }
  })
})

router.post('/logout', adminLogout)


export default router
