import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * Register — Sign-up page with name, email, phone, password, confirm password.
 */
export default function Register() {
    const { register } = useAuth()
    const navigate = useNavigate()

    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
    })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (e) =>
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        if (form.password !== form.confirmPassword) {
            return setError('Passwords do not match')
        }

        if (form.password.length < 6) {
            return setError('Password must be at least 6 characters')
        }

        setLoading(true)
        try {
            await register(form.name, form.email, form.password, form.phone)
            navigate('/dashboard')
        } catch (err) {
            setError(
                err.response?.data?.message || 'Registration failed. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 px-4 py-12">
            {/* Decorative blobs */}
            <div className="absolute top-20 -left-32 w-72 h-72 bg-emergency-500/15 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl" />

            <div className="relative w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center gap-2 group">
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
                        Create your account
                    </h1>
                    <p className="mt-1 text-sm text-navy-300">
                        Start protecting your loved ones today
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

                    {/* Name */}
                    <div>
                        <label htmlFor="reg-name" className="block text-sm font-medium text-navy-700 mb-1.5">
                            Full Name
                        </label>
                        <input
                            id="reg-name"
                            name="name"
                            type="text"
                            required
                            value={form.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 focus:outline-none focus:ring-2 focus:ring-emergency-500/30 focus:border-emergency-500 transition"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label htmlFor="reg-email" className="block text-sm font-medium text-navy-700 mb-1.5">
                            Email Address
                        </label>
                        <input
                            id="reg-email"
                            name="email"
                            type="email"
                            required
                            value={form.email}
                            onChange={handleChange}
                            placeholder="john@example.com"
                            className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 focus:outline-none focus:ring-2 focus:ring-emergency-500/30 focus:border-emergency-500 transition"
                        />
                    </div>

                    {/* Phone */}
                    <div>
                        <label htmlFor="reg-phone" className="block text-sm font-medium text-navy-700 mb-1.5">
                            Phone Number <span className="text-navy-400">(optional)</span>
                        </label>
                        <input
                            id="reg-phone"
                            name="phone"
                            type="tel"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+91 9876543210"
                            className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 focus:outline-none focus:ring-2 focus:ring-emergency-500/30 focus:border-emergency-500 transition"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label htmlFor="reg-password" className="block text-sm font-medium text-navy-700 mb-1.5">
                            Password
                        </label>
                        <input
                            id="reg-password"
                            name="password"
                            type="password"
                            required
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Min 6 characters"
                            className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 focus:outline-none focus:ring-2 focus:ring-emergency-500/30 focus:border-emergency-500 transition"
                        />
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label htmlFor="reg-confirm" className="block text-sm font-medium text-navy-700 mb-1.5">
                            Confirm Password
                        </label>
                        <input
                            id="reg-confirm"
                            name="confirmPassword"
                            type="password"
                            required
                            value={form.confirmPassword}
                            onChange={handleChange}
                            placeholder="Re-enter password"
                            className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 focus:outline-none focus:ring-2 focus:ring-emergency-500/30 focus:border-emergency-500 transition"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emergency-500 to-emergency-600 text-white font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Creating account...' : 'Create Account'}
                    </button>

                    <p className="text-center text-sm text-navy-500">
                        Already have an account?{' '}
                        <Link to="/login" className="text-emergency-500 font-semibold hover:underline">
                            Sign in
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    )
}
