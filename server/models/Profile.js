const mongoose = require('mongoose')

/**
 * Profile Schema — Stores the user's emergency, medical, and contact details.
 * Seperated from the User model to keep auth tokens lightweight.
 */
const profileSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true,
        },
        // ─── Step 1: Medical & Basic Info ─────────────────────────
        bloodGroup: {
            type: String,
            enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'],
            default: 'Unknown',
        },
        dateOfBirth: {
            type: Date,
        },
        allergies: {
            type: [String],
            default: [],
        },
        medicalConditions: {
            type: [String],
            default: [],
        },
        currentMedications: {
            type: [String],
            default: [],
        },
        // ─── Step 2: Emergency Contacts ────────────────────────────
        emergencyContacts: [
            {
                name: { type: String, required: true },
                phone: { type: String, required: true },
                relationship: { type: String, required: true },
            },
        ],
        // ─── Step 3: Contextual Info (Optional) ────────────────────
        vehicleDetails: {
            makeModel: { type: String, default: '' },
            registrationNumber: { type: String, default: '' },
        },
        petDetails: {
            petName: { type: String, default: '' },
            breed: { type: String, default: '' },
            vetContact: { type: String, default: '' },
        },
    },
    {
        timestamps: true,
    }
)

module.exports = mongoose.model('Profile', profileSchema)
