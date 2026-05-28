const express = require('express')
const router = express.Router()
const { getProfile, upsertProfile, getPublicProfileScanner } = require('../controllers/profileController')
const { protect } = require('../middleware/auth')

/**
 * Profile Routes — /api/profile
 *
 * GET  /api/profile/scan/:userId → PUBLIC scan access (read-only)
 * GET  /api/profile             → Get current logged-in profile
 * POST /api/profile             → Create or Update the profile
 */

router.get('/scan/:userId', getPublicProfileScanner)
router.get('/', protect, getProfile)
router.post('/', protect, upsertProfile)

module.exports = router
