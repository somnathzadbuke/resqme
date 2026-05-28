import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

/**
 * Scan — The public emergency responder page.
 * Extremely high contrast, no authentication needed, rapid load.
 */
export default function Scan() {
    const { id } = useParams()
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchEmergencyProfile = async () => {
            try {
                const res = await axios.get(`/api/profile/scan/${id}`)
                setProfile(res.data.profile)
            } catch (err) {
                setError(err.response?.data?.message || 'Emergency profile not found.')
            } finally {
                setLoading(false)
            }
        }
        fetchEmergencyProfile()
    }, [id])

    if (loading) {
        return (
            <div className="min-h-screen bg-navy-900 flex flex-col items-center justify-center">
                <div className="w-12 h-12 border-4 border-emergency-500 border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-white font-medium animate-pulse">Loading Emergency Protocol...</p>
            </div>
        )
    }

    if (error || !profile) {
        return (
            <div className="min-h-screen bg-navy-900 flex flex-col items-center justify-center p-4">
                <div className="bg-white p-8 rounded-3xl max-w-md w-full text-center shadow-2xl">
                    <div className="w-20 h-20 bg-emergency-100 text-emergency-600 rounded-full flex items-center justify-center mx-auto mb-5">
                        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-bold text-navy-800 mb-2">Profile Not Found</h1>
                    <p className="text-navy-500 mb-6">{error}</p>
                    <Link to="/" className="inline-block px-6 py-3 rounded-xl bg-navy-800 text-white font-medium">
                        Return to Homepage
                    </Link>
                </div>
            </div>
        )
    }

    // The actual emergency view (Red themed, massive texts)
    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Critical Red Header */}
            <div className="bg-emergency-600 text-white pt-12 pb-24 px-4 relative overflow-hidden shadow-md">
                {/* Warning Stripes Background */}
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 20px, transparent 20px, transparent 40px)' }} />

                <div className="max-w-3xl mx-auto relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold tracking-widest text-sm mb-6 animate-pulse">
                        <span className="w-2 h-2 rounded-full bg-white block" />
                        EMERGENCY MEDICAL DATA
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black mb-2">
                        {profile.user?.name || 'Unknown User'}
                    </h1>
                    <p className="text-emergency-100 font-medium text-lg">
                        Please contact emergency responders immediately.
                    </p>
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-4 -mt-16 relative z-20 space-y-6">

                {/* Blood Group Huge Alert */}
                <div className="bg-white rounded-3xl shadow-xl flex items-center justify-between p-6 sm:p-8 border-l-8 border-emergency-500">
                    <div>
                        <h2 className="text-sm font-bold text-navy-400 uppercase tracking-widest">Blood Group</h2>
                        <div className="text-6xl sm:text-7xl font-black text-navy-900 mt-1">{profile.bloodGroup}</div>
                    </div>
                    <div className="text-8xl select-none opacity-10 grayscale">🩸</div>
                </div>

                {/* Actionable Emergency Contacts */}
                <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 border border-gray-100">
                    <h2 className="text-lg font-bold text-navy-800 border-b border-gray-100 pb-3 mb-5 flex items-center gap-2">
                        <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                        Emergency Contacts
                    </h2>

                    <div className="flex flex-col gap-4">
                        {profile.emergencyContacts.map((contact, i) => (
                            <a
                                key={i}
                                href={`tel:${contact.phone}`}
                                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-gray-50 border border-gray-200 hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer"
                            >
                                <div>
                                    <h3 className="text-xl font-bold text-navy-900">{contact.name}</h3>
                                    <span className="text-sm font-medium text-navy-500 uppercase tracking-wider">{contact.relationship}</span>
                                </div>
                                <div className="flex items-center gap-3 bg-emerald-500 group-hover:bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold shadow-sm transition-colors text-center justify-center">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                    Tap to Call
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

                {/* Medical Deep Dive */}
                <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 border border-gray-100">
                    <h2 className="text-lg font-bold text-navy-800 border-b border-gray-100 pb-3 mb-5 flex items-center gap-2">
                        <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        Medical Context
                    </h2>

                    <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                            <span className="block text-xs font-bold text-navy-400 uppercase tracking-widest mb-2">Known Allergies</span>
                            {profile.allergies?.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                    {profile.allergies.map((a, i) => (
                                        <span key={i} className="px-3 py-1.5 bg-amber-50 text-amber-700 rounded-lg text-sm font-bold border border-amber-200">{a}</span>
                                    ))}
                                </div>
                            ) : (
                                <span className="text-navy-500 italic">None reported</span>
                            )}
                        </div>

                        <div>
                            <span className="block text-xs font-bold text-navy-400 uppercase tracking-widest mb-2">Medical Conditions</span>
                            {profile.medicalConditions?.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                    {profile.medicalConditions.map((c, i) => (
                                        <span key={i} className="px-3 py-1.5 bg-red-50 text-red-700 rounded-lg text-sm font-bold border border-red-200">{c}</span>
                                    ))}
                                </div>
                            ) : (
                                <span className="text-navy-500 italic">None reported</span>
                            )}
                        </div>

                        <div className="sm:col-span-2">
                            <span className="block text-xs font-bold text-navy-400 uppercase tracking-widest mb-2">Current Medications</span>
                            {profile.currentMedications?.length > 0 ? (
                                <ul className="grid sm:grid-cols-2 gap-2">
                                    {profile.currentMedications.map((m, i) => (
                                        <li key={i} className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm font-medium text-navy-800 flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-blue-500" />
                                            {m}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <span className="text-navy-500 italic">None reported</span>
                            )}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}
