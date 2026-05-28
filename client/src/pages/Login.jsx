import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * Login — Sign-in page with email and password.
 */
export default function Login() {
    const { login } = useAuth()
    const navigate = useNavigate()

    const [form, setForm] = useState({ email: '', password: '' })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (e) =>
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            await login(form.email, form.password)
            navigate('/dashboard')
        } catch (err) {
            setError(
                err.response?.data?.message || 'Login failed. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 px-4 py-12">
            {/* Decorative blobs */}
            <div className="absolute top-20 -right-32 w-72 h-72 bg-emergency-500/15 rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-0 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl" />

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
                        Welcome back
                    </h1>
                    <p className="mt-1 text-sm text-navy-300">
                        Sign in to manage your emergency profiles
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

                    {/* Email */}
                    <div>
                        <label htmlFor="login-email" className="block text-sm font-medium text-navy-700 mb-1.5">
                            Email Address
                        </label>
                        <input
                            id="login-email"
                            name="email"
                            type="email"
                            required
                            value={form.email}
                            onChange={handleChange}
                            placeholder="john@example.com"
                            className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 focus:outline-none focus:ring-2 focus:ring-emergency-500/30 focus:border-emergency-500 transition"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <div className="flex items-center justify-between mb-1.5">
                            <label htmlFor="login-password" className="block text-sm font-medium text-navy-700">
                                Password
                            </label>
                            <Link
                                to="/forgot-password"
                                className="text-xs text-emergency-500 hover:underline font-medium"
                            >
                                Forgot password?
                            </Link>
                        </div>
                        <input
                            id="login-password"
                            name="password"
                            type="password"
                            required
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 focus:outline-none focus:ring-2 focus:ring-emergency-500/30 focus:border-emergency-500 transition"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emergency-500 to-emergency-600 text-white font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>

                    <p className="text-center text-sm text-navy-500">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-emergency-500 font-semibold hover:underline">
                            Sign up
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    )
}
