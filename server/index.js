require('dotenv').config()
const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')

// ─── Route imports ──────────────────────────────────────────
const authRoutes = require('./routes/auth')
const profileRoutes = require('./routes/profile')

// ─── Initialize Express ─────────────────────────────────────
const app = express()

// ─── Middleware ──────────────────────────────────────────────
// CORS — allow requests from React dev server and production domain
app.use(
    cors({
        origin: [
            process.env.CLIENT_URL,
            'https://resqme.in',
            'http://localhost:5173',
            'http://localhost:3000',
        ],
        credentials: true,
    })
)

// Parse JSON bodies (mobile & web)
app.use(express.json())

// ─── API Routes ─────────────────────────────────────────────
app.use('/api/auth', authRoutes)
app.use('/api/profile', profileRoutes)

// ─── Health check ───────────────────────────────────────────
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'ResqMe API is running',
        timestamp: new Date().toISOString(),
    })
})

// ─── 404 handler ────────────────────────────────────────────
app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Route not found' })
})

// ─── Global error handler ───────────────────────────────────
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err)
    res.status(500).json({ success: false, message: 'Internal server error' })
})

// ─── Start Server ───────────────────────────────────────────
const PORT = process.env.PORT || 5000

const startServer = async () => {
    await connectDB()
    app.listen(PORT, () => {
        console.log(`🚀 ResqMe API running on port ${PORT}`)
        console.log(`📡 Health: http://localhost:${PORT}/api/health`)
    })
}

startServer()
