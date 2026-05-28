import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProfile } from '../context/ProfileContext'

/**
 * EditProfile — Wizard/Multi-step form for user profile setup.
 * Step 1: Basic & Medical Info
 * Step 2: Emergency Contacts
 * Step 3: Vehicle & Pet Details
 */
export default function EditProfile() {
    const { profile, upsertProfile, loading } = useProfile()
    const navigate = useNavigate()

    const [step, setStep] = useState(1)
    const [error, setError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    // ─── Form State ─────────────────────────────────────────────
    const [formData, setFormData] = useState({
        bloodGroup: profile?.bloodGroup || 'Unknown',
        dateOfBirth: profile?.dateOfBirth ? profile.dateOfBirth.split('T')[0] : '',
        allergies: profile?.allergies?.join(', ') || '',
        medicalConditions: profile?.medicalConditions?.join(', ') || '',
        currentMedications: profile?.currentMedications?.join(', ') || '',
        emergencyContacts: profile?.emergencyContacts?.length
            ? profile.emergencyContacts
            : [{ name: '', phone: '', relationship: '' }],
        vehicleDetails: {
            makeModel: profile?.vehicleDetails?.makeModel || '',
            registrationNumber: profile?.vehicleDetails?.registrationNumber || '',
        },
        petDetails: {
            petName: profile?.petDetails?.petName || '',
            breed: profile?.petDetails?.breed || '',
            vetContact: profile?.petDetails?.vetContact || '',
        },
    })

    // ─── Auto-resize Textarea helper ────────────────────────────
    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    // ─── Nested Handlers ────────────────────────────────────────
    const handleNestedChange = (category, field, value) => {
        setFormData((prev) => ({
            ...prev,
            [category]: { ...prev[category], [field]: value },
        }))
    }

    const handleContactChange = (index, field, value) => {
        const newContacts = [...formData.emergencyContacts]
        newContacts[index][field] = value
        setFormData({ ...formData, emergencyContacts: newContacts })
    }

    const addContact = () => {
        if (formData.emergencyContacts.length >= 3) return
        setFormData({
            ...formData,
            emergencyContacts: [
                ...formData.emergencyContacts,
                { name: '', phone: '', relationship: '' },
            ],
        })
    }

    const removeContact = (index) => {
        const newContacts = formData.emergencyContacts.filter((_, i) => i !== index)
        setFormData({ ...formData, emergencyContacts: newContacts })
    }

    // ─── Submit ─────────────────────────────────────────────────
    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setIsSubmitting(true)

        try {
            // Process comma-separated strings to arrays
            const payload = {
                ...formData,
                allergies: formData.allergies.split(',').map((s) => s.trim()).filter(Boolean),
                medicalConditions: formData.medicalConditions.split(',').map((s) => s.trim()).filter(Boolean),
                currentMedications: formData.currentMedications.split(',').map((s) => s.trim()).filter(Boolean),
                // Filter out completely empty contact rows
                emergencyContacts: formData.emergencyContacts.filter((c) => c.name && c.phone),
            }

            await upsertProfile(payload)
            navigate('/dashboard')
        } catch (err) {
            setError(err.message)
        } finally {
            setIsSubmitting(false)
        }
    }

    const nextStep = () => setStep(step + 1)
    const prevStep = () => setStep(step - 1)

    // ─── Renders ────────────────────────────────────────────────
    const renderStepIndicators = () => (
        <div className="flex items-center justify-center mb-8">
            {[1, 2, 3].map((num, i) => (
                <div key={num} className="flex items-center">
                    <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step === num
                                ? 'bg-emergency-500 text-white shadow-lg shadow-emergency-500/30'
                                : step > num
                                    ? 'bg-green-500 text-white'
                                    : 'bg-navy-100 text-navy-400'
                            }`}
                    >
                        {step > num ? '✓' : num}
                    </div>
                    {i < 2 && (
                        <div
                            className={`w-12 sm:w-20 h-1 mx-2 rounded ${step > num ? 'bg-green-500' : 'bg-navy-100'
                                }`}
                        />
                    )}
                </div>
            ))}
        </div>
    )

    return (
        <div className="min-h-screen bg-navy-50 py-20 px-4 sm:px-6 lg:px-8">
            {/* Background Decor */}
            <div className="fixed top-0 left-0 w-full h-96 bg-gradient-to-b from-navy-900 to-navy-50 -z-10" />

            <div className="max-w-2xl mx-auto">
                <div className="text-center mb-8 text-white">
                    <h1 className="text-3xl font-bold">
                        {profile ? 'Edit Profile' : 'Complete Your Profile'}
                    </h1>
                    <p className="mt-2 text-navy-200">
                        Vital information for emergency responders. Secure and private.
                    </p>
                </div>

                {renderStepIndicators()}

                <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-10 border border-navy-100 relative overflow-hidden">
                    {error && (
                        <div className="mb-6 p-4 rounded-xl bg-emergency-50 border border-emergency-200 text-emergency-600 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        {/* ─── STEP 1 ────────────────────────────────────────── */}
                        {step === 1 && (
                            <div className="space-y-6 animate-fade-in">
                                <h2 className="text-xl font-semibold text-navy-800 border-b border-navy-100 pb-2">
                                    Basic & Medical Information
                                </h2>

                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-sm font-medium text-navy-700 mb-1.5">Blood Group</label>
                                        <select
                                            name="bloodGroup"
                                            value={formData.bloodGroup}
                                            onChange={handleChange}
                                            className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 bg-white focus:outline-none focus:ring-2 focus:ring-emergency-500/30 focus:border-emergency-500"
                                        >
                                            <option value="Unknown">Unknown</option>
                                            <option value="A+">A+</option>
                                            <option value="A-">A-</option>
                                            <option value="B+">B+</option>
                                            <option value="B-">B-</option>
                                            <option value="AB+">AB+</option>
                                            <option value="AB-">AB-</option>
                                            <option value="O+">O+</option>
                                            <option value="O-">O-</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-navy-700 mb-1.5">Date of Birth</label>
                                        <input
                                            type="date"
                                            name="dateOfBirth"
                                            value={formData.dateOfBirth}
                                            onChange={handleChange}
                                            className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-emergency-500/30 focus:border-emergency-500"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-navy-700 mb-1.5">
                                        Allergies <span className="text-navy-400 font-normal">(comma separated)</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="allergies"
                                        value={formData.allergies}
                                        onChange={handleChange}
                                        placeholder="e.g. Peanuts, Penicillin"
                                        className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-emergency-500/30 focus:border-emergency-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-navy-700 mb-1.5">
                                        Medical Conditions <span className="text-navy-400 font-normal">(comma separated)</span>
                                    </label>
                                    <textarea
                                        name="medicalConditions"
                                        value={formData.medicalConditions}
                                        onChange={handleChange}
                                        rows="2"
                                        placeholder="e.g. Asthma, Type 1 Diabetes"
                                        className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-emergency-500/30 focus:border-emergency-500 resize-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-navy-700 mb-1.5">
                                        Current Medications <span className="text-navy-400 font-normal">(comma separated)</span>
                                    </label>
                                    <textarea
                                        name="currentMedications"
                                        value={formData.currentMedications}
                                        onChange={handleChange}
                                        rows="2"
                                        placeholder="e.g. Albuterol Inhaler"
                                        className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-emergency-500/30 focus:border-emergency-500 resize-none"
                                    />
                                </div>
                            </div>
                        )}

                        {/* ─── STEP 2 ────────────────────────────────────────── */}
                        {step === 2 && (
                            <div className="space-y-6 animate-fade-in">
                                <div className="flex items-center justify-between border-b border-navy-100 pb-2">
                                    <h2 className="text-xl font-semibold text-navy-800">Emergency Contacts</h2>
                                    <button
                                        type="button"
                                        onClick={addContact}
                                        disabled={formData.emergencyContacts.length >= 3}
                                        className="text-sm font-medium text-emerald-600 hover:text-emerald-700 disabled:opacity-50"
                                    >
                                        + Add More
                                    </button>
                                </div>

                                {formData.emergencyContacts.map((contact, index) => (
                                    <div key={index} className="p-4 rounded-2xl bg-navy-50/50 border border-navy-100 relative group">
                                        {formData.emergencyContacts.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeContact(index)}
                                                className="absolute right-4 top-4 text-navy-400 hover:text-emergency-500 transition-colors"
                                                title="Remove Contact"
                                            >
                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </button>
                                        )}

                                        <div className="grid sm:grid-cols-2 gap-4 mb-4 mt-2">
                                            <div>
                                                <label className="block text-xs font-semibold text-navy-500 uppercase tracking-wider mb-1">Name</label>
                                                <input
                                                    type="text"
                                                    required={index === 0}
                                                    value={contact.name}
                                                    onChange={(e) => handleContactChange(index, 'name', e.target.value)}
                                                    placeholder="Contact Name"
                                                    className="w-full rounded-lg border border-navy-200 px-3 py-2 text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-semibold text-navy-500 uppercase tracking-wider mb-1">Phone</label>
                                                <input
                                                    type="tel"
                                                    required={index === 0}
                                                    value={contact.phone}
                                                    onChange={(e) => handleContactChange(index, 'phone', e.target.value)}
                                                    placeholder="Phone Number"
                                                    className="w-full rounded-lg border border-navy-200 px-3 py-2 text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-navy-500 uppercase tracking-wider mb-1">Relationship</label>
                                            <input
                                                type="text"
                                                required={index === 0}
                                                value={contact.relationship}
                                                onChange={(e) => handleContactChange(index, 'relationship', e.target.value)}
                                                placeholder="e.g. Spouse, Parent"
                                                className="w-full rounded-lg border border-navy-200 px-3 py-2 text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* ─── STEP 3 ────────────────────────────────────────── */}
                        {step === 3 && (
                            <div className="space-y-8 animate-fade-in">
                                <div>
                                    <h2 className="text-xl font-semibold text-navy-800 border-b border-navy-100 pb-2 mb-4">
                                        Vehicle Details <span className="text-navy-400 font-normal text-sm">(Optional)</span>
                                    </h2>
                                    <div className="grid sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm font-medium text-navy-700 mb-1.5">Make & Model</label>
                                            <input
                                                type="text"
                                                value={formData.vehicleDetails.makeModel}
                                                onChange={(e) => handleNestedChange('vehicleDetails', 'makeModel', e.target.value)}
                                                placeholder="e.g. Honda City"
                                                className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-navy-700 mb-1.5">Registration Number</label>
                                            <input
                                                type="text"
                                                value={formData.vehicleDetails.registrationNumber}
                                                onChange={(e) => handleNestedChange('vehicleDetails', 'registrationNumber', e.target.value)}
                                                placeholder="e.g. MH 12 AB 1234"
                                                className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 text-uppercase"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h2 className="text-xl font-semibold text-navy-800 border-b border-navy-100 pb-2 mb-4">
                                        Pet Details <span className="text-navy-400 font-normal text-sm">(Optional)</span>
                                    </h2>
                                    <div className="grid sm:grid-cols-3 gap-5">
                                        <div>
                                            <label className="block text-sm font-medium text-navy-700 mb-1.5">Pet Name</label>
                                            <input
                                                type="text"
                                                value={formData.petDetails.petName}
                                                onChange={(e) => handleNestedChange('petDetails', 'petName', e.target.value)}
                                                placeholder="e.g. Tommy"
                                                className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-navy-700 mb-1.5">Breed</label>
                                            <input
                                                type="text"
                                                value={formData.petDetails.breed}
                                                onChange={(e) => handleNestedChange('petDetails', 'breed', e.target.value)}
                                                placeholder="e.g. Golden Retriever"
                                                className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-navy-700 mb-1.5">Vet Contact</label>
                                            <input
                                                type="tel"
                                                value={formData.petDetails.vetContact}
                                                onChange={(e) => handleNestedChange('petDetails', 'vetContact', e.target.value)}
                                                placeholder="Vet Phone No."
                                                className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ─── Navigation Buttons ──────────────────────────────── */}
                        <div className={`mt-10 flex items-center pt-6 border-t border-navy-100 ${step === 1 ? 'justify-end' : 'justify-between'}`}>
                            {step > 1 && (
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className="px-6 py-2.5 rounded-xl border border-navy-200 text-navy-600 font-medium hover:bg-navy-50 transition-colors"
                                >
                                    Back
                                </button>
                            )}
                            {step < 3 ? (
                                <button
                                    type="button"
                                    onClick={nextStep}
                                    className="px-8 py-2.5 rounded-xl bg-navy-800 text-white font-medium hover:bg-navy-900 transition-colors shadow-md"
                                >
                                    Continue
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="px-8 py-2.5 rounded-xl bg-gradient-to-r from-emergency-500 to-emergency-600 text-white font-semibold shadow-md hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? 'Saving Profile...' : 'Save Profile Dashboard'}
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
