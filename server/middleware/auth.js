const jwt = require('jsonwebtoken')
const User = require('../models/User')

/**
 * protect — JWT authentication middleware.
 * Extracts Bearer token from the Authorization header,
 * verifies it, and attaches the user to req.user.
 *
 * Works identically for web and mobile clients.
 */
const protect = async (req, res, next) => {
    let token

    // Check Authorization header for Bearer token
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        token = req.headers.authorization.split(' ')[1]
    }

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Not authorized — no token provided',
        })
    }

    try {
        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        // Attach user to request (excluding password)
        req.user = await User.findById(decoded.id)

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Not authorized — user not found',
            })
        }

        next()
    } catch (err) {
        return res.status(401).json({
            success: false,
            message: 'Not authorized — invalid token',
        })
    }
}

/**
 * authorize — Role-based access control middleware.
 * Usage: authorize('admin')
 */
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Role '${req.user.role}' is not authorized to access this route`,
            })
        }
        next()
    }
}

module.exports = { protect, authorize }
