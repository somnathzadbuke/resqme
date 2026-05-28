const User = require('../models/User')
const crypto = require('crypto')

/**
 * Helper — Send JWT token in JSON response.
 * Used by both register and login endpoints.
 */
const sendTokenResponse = (user, statusCode, res) => {
    const token = user.getSignedJwtToken()

    res.status(statusCode).json({
        success: true,
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
        },
    })
}

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @access  Public
 */
exports.register = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body

        // Check if user already exists
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'An account with this email already exists',
            })
        }

        // Create user
        const user = await User.create({ name, email, password, phone })

        sendTokenResponse(user, 201, res)
    } catch (err) {
        // Handle Mongoose validation errors
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map((e) => e.message)
            return res.status(400).json({ success: false, message: messages[0] })
        }
        console.error('Register error:', err)
        res.status(500).json({ success: false, message: 'Server error' })
    }
}

/**
 * @route   POST /api/auth/login
 * @desc    Login user & return JWT
 * @access  Public
 */
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body

        // Validate input
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please provide email and password',
            })
        }

        // Find user and include password for comparison
        const user = await User.findOne({ email }).select('+password')

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password',
            })
        }

        // Check password
        const isMatch = await user.matchPassword(password)

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password',
            })
        }

        sendTokenResponse(user, 200, res)
    } catch (err) {
        console.error('Login error:', err)
        res.status(500).json({ success: false, message: 'Server error' })
    }
}

/**
 * @route   GET /api/auth/me
 * @desc    Get current logged-in user
 * @access  Protected
 */
exports.getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)

        res.status(200).json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                createdAt: user.createdAt,
            },
        })
    } catch (err) {
        console.error('GetMe error:', err)
        res.status(500).json({ success: false, message: 'Server error' })
    }
}

/**
 * @route   POST /api/auth/forgot-password
 * @desc    Generate reset token
 * @access  Public
 */
exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'No account found with that email',
            })
        }

        // Generate reset token
        const resetToken = user.getResetPasswordToken()
        await user.save({ validateBeforeSave: false })

        // In production, send email with reset URL
        // For now, return the token directly (useful for development & mobile)
        const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`

        res.status(200).json({
            success: true,
            message: 'Password reset token generated',
            resetUrl, // Remove this in production — send via email instead
            resetToken, // Remove this in production
        })
    } catch (err) {
        console.error('ForgotPassword error:', err)
        res.status(500).json({ success: false, message: 'Server error' })
    }
}

/**
 * @route   PUT /api/auth/reset-password/:token
 * @desc    Reset password using token
 * @access  Public
 */
exports.resetPassword = async (req, res) => {
    try {
        const { password } = req.body

        if (!password || password.length < 6) {
            return res.status(400).json({
                success: false,
                message: 'Password must be at least 6 characters',
            })
        }

        // Hash the token from URL to match the stored hash
        const resetPasswordToken = crypto
            .createHash('sha256')
            .update(req.params.token)
            .digest('hex')

        // Find user by hashed token and check expiry
        const user = await User.findOne({
            resetPasswordToken,
            resetPasswordExpire: { $gt: Date.now() },
        })

        if (!user) {
            return res.status(400).json({
                success: false,
                message: 'Invalid or expired reset token',
            })
        }

        // Set new password
        user.password = password
        user.resetPasswordToken = undefined
        user.resetPasswordExpire = undefined
        await user.save()

        sendTokenResponse(user, 200, res)
    } catch (err) {
        console.error('ResetPassword error:', err)
        res.status(500).json({ success: false, message: 'Server error' })
    }
}
