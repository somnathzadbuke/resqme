const express = require('express')
const router = express.Router()
const {
    register,
    login,
    getMe,
    forgotPassword,
    resetPassword,
} = require('../controllers/authController')
const { protect } = require('../middleware/auth')

/**
 * Auth Routes — /api/auth
 *
 * POST   /register         → Create user, return JWT
 * POST   /login            → Verify creds, return JWT
 * GET    /me               → Get current user (protected)
 * POST   /forgot-password  → Generate reset token
 * PUT    /reset-password/:token → Reset password
 */
router.post('/register', register)
router.post('/login', login)
router.get('/me', protect, getMe)
router.post('/forgot-password', forgotPassword)
router.put('/reset-password/:token', resetPassword)

module.exports = router
