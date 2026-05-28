import { Link } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import { useAuth } from '../context/AuthContext'
import { useProfile } from '../context/ProfileContext'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

/**
 * Dashboard — Displays user info and complete emergency profile context.
 */
export default function Dashboard() {
    const { user, logout } = useAuth()
    const { profile, loading } = useProfile()

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-navy-50">
                <div className="w-10 h-10 border-4 border-emergency-500 border-t-transparent rounded-full animate-spin" />
            </div>
        )
    }

    // Generate the unique scan URL
    const scanUrl = `${window.location.origin}/scan/${user?.id}`

    return (
        <div className="min-h-screen bg-navy-50 text-navy-800">
            <Navbar />
            <main className="pt-24 pb-20">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Welcome Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                        <div className="flex items-center gap-5">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emergency-500 to-emergency-600 flex items-center justify-center text-white text-2xl font-bold shadow-md">
                                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-navy-800">
                                    Welcome, {user?.name.split(' ')[0] || 'User'} 👋
                                </h1>
                                <p className="text-navy-500 text-sm mt-1">{user?.email}</p>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <Link
                                to="/profile/edit"
                                className="px-5 py-2.5 rounded-xl bg-white border border-navy-200 text-navy-700 font-medium hover:bg-navy-50 hover:border-navy-300 transition-colors shadow-sm text-sm"
                            >
                                {profile ? 'Edit Profile' : 'Setup Profile'}
                            </Link>
                            <button
                                onClick={logout}
                                className="px-5 py-2.5 rounded-xl border border-navy-200 text-emergency-600 text-sm font-medium hover:bg-emergency-50 transition-colors"
                            >
                                Sign Out
                            </button>
                        </div>
                    </div>

                    {/* Missing Profile Alert */}
                    {!profile && (
                        <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-6 md:p-8 text-white shadow-lg mb-8 relative overflow-hidden">
                            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
                            <h2 className="text-xl font-bold mb-2">Your profile is incomplete! ⚠️</h2>
                            <p className="text-white/90 mb-6 max-w-2xl">
                                To guarantee your safety and generate your emergency QR Code, you must complete your Medical Profile and assign Emergency Contacts.
                            </p>
                            <Link
                                to="/profile/edit"
                                className="inline-block bg-white text-amber-600 font-bold px-6 py-3 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all text-sm uppercase tracking-wider"
                            >
                                Complete Profile Now
                            </Link>
                        </div>
                    )}

                    {/* Core Profile Display */}
                    {profile && (
                        <div className="grid lg:grid-cols-3 gap-8">

                            {/* Left Column: QR Code, Medical & Blood */}
                            <div className="lg:col-span-1 space-y-8">

                                {/* QR Code Identity Card */}
                                <div className="bg-white rounded-3xl p-6 shadow-md border-t-4 border-navy-800 text-center relative overflow-hidden">
                                    <h3 className="text-sm font-bold text-navy-400 uppercase tracking-widest mb-4">Your Emergency QR</h3>
                                    <div className="flex justify-center mb-4 p-4 bg-white border border-navy-100 rounded-2xl inline-block shadow-inner">
                                        <QRCodeSVG
                                            value={scanUrl}
                                            size={160}
                                            bgColor={"#ffffff"}
                                            fgColor={"#0f172a"}
                                            level={"Q"}
                                        />
                                    </div>
                                    <p className="text-xs text-navy-500 mb-4 px-2">Print this QR code and attach it to your bike, helmet, or ID card.</p>
                                    <button
                                        onClick={() => window.print()}
                                        className="w-full py-2.5 bg-navy-800 hover:bg-navy-900 text-white rounded-xl text-sm font-semibold transition-colors"
                                    >
                                        Print ID Card
                                    </button>
                                </div>

                                {/* Blood Group Highlight Card */}
                                <div className="bg-white rounded-3xl p-6 shadow-md border-t-4 border-emergency-500 text-center relative overflow-hidden">
                                    <div className="absolute -bottom-4 -right-4 text-9xl font-black text-navy-50/50 pointer-events-none select-none">
                                        🩸
                                    </div>
                                    <h3 className="text-sm font-bold text-navy-400 uppercase tracking-widest mb-2">Blood Group</h3>
                                    <div className="text-5xl font-black text-emergency-500 mb-2">{profile.bloodGroup}</div>
                                    <p className="text-xs text-navy-400">Essential for critical response</p>
                                </div>

                                {/* Medical Data Card */}
                                <div className="bg-white rounded-3xl p-6 shadow-md border border-navy-100">
                                    <h3 className="text-lg font-bold text-navy-800 border-b border-navy-100 pb-3 mb-4">
                                        Medical Details
                                    </h3>

                                    <div className="space-y-4">
                                        <div>
                                            <span className="text-xs font-semibold text-navy-400 uppercase tracking-wider block mb-1">Allergies</span>
                                            {profile.allergies?.length > 0 ? (
                                                <div className="flex flex-wrap gap-2">
                                                    {profile.allergies.map((a, i) => (
                                                        <span key={i} className="px-2.5 py-1 bg-amber-50 text-amber-700 rounded-md text-sm font-medium border border-amber-100">{a}</span>
                                                    ))}
                                                </div>
                                            ) : (
                                                <span className="text-sm text-navy-300 italic">None reported</span>
                                            )}
                                        </div>

                                        <div>
                                            <span className="text-xs font-semibold text-navy-400 uppercase tracking-wider block mb-1">Conditions</span>
                                            {profile.medicalConditions?.length > 0 ? (
                                                <ul className="list-disc list-inside text-sm text-navy-700 space-y-1">
                                                    {profile.medicalConditions.map((c, i) => <li key={i}>{c}</li>)}
                                                </ul>
                                            ) : (
                                                <span className="text-sm text-navy-300 italic">None reported</span>
                                            )}
                                        </div>

                                        <div>
                                            <span className="text-xs font-semibold text-navy-400 uppercase tracking-wider block mb-1">Current Medications</span>
                                            {profile.currentMedications?.length > 0 ? (
                                                <ul className="list-disc list-inside text-sm text-navy-700 space-y-1">
                                                    {profile.currentMedications.map((m, i) => <li key={i}>{m}</li>)}
                                                </ul>
                                            ) : (
                                                <span className="text-sm text-navy-300 italic">None reported</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Emergency Contacts & Extras */}
                            <div className="lg:col-span-2 space-y-8">

                                {/* Emergency Contacts */}
                                <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-navy-100">
                                    <div className="flex items-center justify-between border-b border-navy-100 pb-3 mb-6">
                                        <h3 className="text-lg font-bold text-navy-800">Emergency Contacts</h3>
                                        <span className="bg-emerald-50 text-emerald-600 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider border border-emerald-100">
                                            Primary Responders
                                        </span>
                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-4">
                                        {profile.emergencyContacts?.map((contact, i) => (
                                            <div key={i} className="bg-navy-50 rounded-2xl p-4 flex items-start gap-4">
                                                <div className="w-10 h-10 rounded-full bg-navy-200 flex items-center justify-center text-navy-600 font-bold shrink-0">
                                                    {contact.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold text-navy-800 leading-tight">{contact.name}</h4>
                                                    <span className="text-xs text-navy-500 bg-white px-2 py-0.5 rounded shadow-sm border border-navy-100 mt-1 inline-block">
                                                        {contact.relationship}
                                                    </span>
                                                    <a href={`tel:${contact.phone}`} className="block mt-2 text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors">
                                                        {contact.phone}
                                                    </a>
                                                </div>
                                            </div>
                                        ))}
                                        {(!profile.emergencyContacts || profile.emergencyContacts.length === 0) && (
                                            <div className="col-span-2 text-sm text-navy-400 italic">No emergency contacts added yet.</div>
                                        )}
                                    </div>
                                </div>

                                {/* Optional Contextual Data Grid */}
                                <div className="grid sm:grid-cols-2 gap-8">
                                    {/* Vehicle */}
                                    {(profile.vehicleDetails?.makeModel || profile.vehicleDetails?.registrationNumber) && (
                                        <div className="bg-white rounded-3xl p-6 shadow-md border border-navy-100">
                                            <h3 className="text-sm font-bold text-navy-400 uppercase tracking-widest mb-4">Vehicle Details</h3>
                                            <div className="space-y-3 pt-2 text-sm">
                                                <div>
                                                    <span className="text-navy-400 block text-xs">Make & Model</span>
                                                    <span className="font-semibold text-navy-800">{profile.vehicleDetails.makeModel || 'N/A'}</span>
                                                </div>
                                                <div>
                                                    <span className="text-navy-400 block text-xs">Registration No.</span>
                                                    <span className="font-semibold text-navy-800">{profile.vehicleDetails.registrationNumber || 'N/A'}</span>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Pet */}
                                    {(profile.petDetails?.petName) && (
                                        <div className="bg-white rounded-3xl p-6 shadow-md border border-navy-100">
                                            <h3 className="text-sm font-bold text-navy-400 uppercase tracking-widest mb-4">Pet Context</h3>
                                            <div className="space-y-3 pt-2 text-sm">
                                                <div>
                                                    <span className="text-navy-400 block text-xs">Pet Name & Breed</span>
                                                    <span className="font-semibold text-navy-800">{profile.petDetails.petName} — {profile.petDetails.breed || 'Unknown Breed'}</span>
                                                </div>
                                                <div>
                                                    <span className="text-navy-400 block text-xs">Vet Contact</span>
                                                    <span className="font-semibold text-navy-800">{profile.petDetails.vetContact || 'N/A'}</span>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                            </div>
                        </div>
                    )}

                </div>
            </main>
            <Footer />
        </div>
    )
}
