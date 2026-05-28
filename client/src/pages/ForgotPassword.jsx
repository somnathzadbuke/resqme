import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * ForgotPassword — Email input to request a password reset link.
 */
export default function ForgotPassword() {
    const { forgotPassword } = useAuth()
    const [email, setEmail] = useState('')
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setSuccess('')
        setLoading(true)
        try {
            const data = await forgotPassword(email)
            setSuccess(
                'If an account exists with that email, a reset link has been generated. Check the console/API response for the reset URL (email integration coming soon).'
            )
            // In dev mode, show the reset URL for convenience
            if (data.resetUrl) {
                setSuccess(
                    `Reset link generated! Use this URL to reset your password:\n${data.resetUrl}`
                )
            }
        } catch (err) {
            setError(
                err.response?.data?.message || 'Something went wrong. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 px-4 py-12">
            <div className="absolute top-20 -left-32 w-72 h-72 bg-sky-500/15 rounded-full blur-3xl" />

            <div className="relative w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center gap-2">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emergency-500 to-emergency-600 flex items-center justify-center shadow-md">
                            <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="3" width="7" height="7" rx="1" />
                                <rect x="14" y="3" width="7" height="7" rx="1" />
                                <rect x="3" y="14" width="7" height="7" rx="1" />
                                <path d="M14 14h3v3h-3zM18 18h3v3h-3z" />
                            </svg>
                        </div>
                        <span className="text-2xl font-bold text-white">ResqMe</span>
                    </Link>
                    <h1 className="mt-4 text-xl font-semibold text-white">
                        Forgot your password?
                    </h1>
                    <p className="mt-1 text-sm text-navy-300">
                        Enter your email and we'll send you a reset link
                    </p>
                </div>

                {/* Card */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-white rounded-2xl shadow-2xl p-8 space-y-5"
                >
                    {error && (
                        <div className="p-3 rounded-xl bg-emergency-50 border border-emergency-200 text-emergency-600 text-sm">
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className="p-3 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm whitespace-pre-wrap break-all">
                            {success}
                        </div>
                    )}

                    <div>
                        <label htmlFor="forgot-email" className="block text-sm font-medium text-navy-700 mb-1.5">
                            Email Address
                        </label>
                        <input
                            id="forgot-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="john@example.com"
                            className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 focus:outline-none focus:ring-2 focus:ring-emergency-500/30 focus:border-emergency-500 transition"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emergency-500 to-emergency-600 text-white font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Sending...' : 'Send Reset Link'}
                    </button>

                    <p className="text-center text-sm text-navy-500">
                        Remember your password?{' '}
                        <Link to="/login" className="text-emergency-500 font-semibold hover:underline">
                            Back to login
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    )
}
