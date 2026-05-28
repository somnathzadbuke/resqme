const Profile = require('../models/Profile')

/**
 * @route   GET /api/profile
 * @desc    Get current user's profile
 * @access  Protected
 */
exports.getProfile = async (req, res) => {
    try {
        const profile = await Profile.findOne({ user: req.user.id })

        if (!profile) {
            return res.status(404).json({
                success: false,
                message: 'No profile found for this user',
            })
        }

        res.status(200).json({
            success: true,
            profile,
        })
    } catch (err) {
        console.error('GetProfile Error:', err)
        res.status(500).json({ success: false, message: 'Server error' })
    }
}

/**
 * @route   POST /api/profile
 * @desc    Create or update user profile
 * @access  Protected
 */
exports.upsertProfile = async (req, res) => {
    try {
        const {
            bloodGroup,
            dateOfBirth,
            allergies,
            medicalConditions,
            currentMedications,
            emergencyContacts,
            vehicleDetails,
            petDetails,
        } = req.body

        // Build profile object
        const profileFields = {
            user: req.user.id,
            bloodGroup,
            dateOfBirth,
            allergies: allergies || [],
            medicalConditions: medicalConditions || [],
            currentMedications: currentMedications || [],
            emergencyContacts: emergencyContacts || [],
            vehicleDetails: vehicleDetails || {},
            petDetails: petDetails || {},
        }

        // Try to update existing profile
        let profile = await Profile.findOne({ user: req.user.id })

        if (profile) {
            profile = await Profile.findOneAndUpdate(
                { user: req.user.id },
                { $set: profileFields },
                { new: true, runValidators: true }
            )
            return res.status(200).json({ success: true, profile })
        }

        // If no existing profile, create new
        profile = await Profile.create(profileFields)

        res.status(201).json({ success: true, profile })
    } catch (err) {
        console.error('UpsertProfile Error:', err)
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map((e) => e.message)
            return res.status(400).json({ success: false, message: messages[0] })
        }
        res.status(500).json({ success: false, message: 'Server error' })
    }
}

/**
 * @route   GET /api/profile/scan/:userId
 * @desc    Public endpoint for emergency responders to fetch critical data
 * @access  Public (No Auth Required)
 */
exports.getPublicProfileScanner = async (req, res) => {
    try {
        const profile = await Profile.findOne({ user: req.params.userId }).populate(
            'user',
            'name' // ONLY return the name from the User table, strictly exclude everything else
        )

        if (!profile) {
            return res.status(404).json({
                success: false,
                message: 'No emergency profile found for this QR code',
            })
        }

        res.status(200).json({
            success: true,
            profile,
        })
    } catch (err) {
        console.error('Scanner API Error:', err)
        res.status(500).json({ success: false, message: 'Server error' })
    }
}

