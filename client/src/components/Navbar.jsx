import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * Navbar — Sticky navigation bar with scroll-linked styling.
 * Shows login/signup when logged out, user name & logout when logged in.
 */
const navLinks = [
    { label: 'How It Works', hash: '#how-it-works' },
    { label: 'Use Cases', hash: '#use-cases' },
    { label: 'Features', hash: '#features' },
    { label: 'About', hash: '#about' },
    { label: 'Contact', hash: '#contact' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const location = useLocation()
    const isHome = location.pathname === '/'
    const { user, isAuthenticated, logout } = useAuth()

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const getHref = (hash) => (isHome ? hash : `/${hash}`)
    const isLight = scrolled || !isHome

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isLight
                    ? 'bg-white/95 backdrop-blur-md shadow-lg'
                    : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emergency-500 to-emergency-600 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                        <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="3" width="7" height="7" rx="1" />
                            <rect x="14" y="3" width="7" height="7" rx="1" />
                            <rect x="3" y="14" width="7" height="7" rx="1" />
                            <path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 18h.01M18 14h.01" />
                        </svg>
                    </div>
                    <span className="text-xl font-bold bg-gradient-to-r from-navy-700 to-emergency-500 bg-clip-text text-transparent">
                        ResqMe
                    </span>
                </Link>

                {/* Desktop links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((l) => (
                        <a
                            key={l.hash}
                            href={getHref(l.hash)}
                            className={`text-sm font-medium transition-colors ${isLight
                                    ? 'text-navy-600 hover:text-emergency-500'
                                    : 'text-navy-200 hover:text-white'
                                }`}
                        >
                            {l.label}
                        </a>
                    ))}

                    {/* Auth buttons */}
                    {isAuthenticated ? (
                        <div className="flex items-center gap-3 ml-2">
                            <Link
                                to="/dashboard"
                                className={`text-sm font-medium transition-colors ${isLight ? 'text-navy-600 hover:text-emergency-500' : 'text-navy-200 hover:text-white'
                                    }`}
                            >
                                Dashboard
                            </Link>
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emergency-500 to-emergency-600 flex items-center justify-center text-white text-xs font-bold">
                                    {user?.name?.charAt(0)?.toUpperCase()}
                                </div>
                                <button
                                    onClick={logout}
                                    className={`text-sm font-medium transition-colors cursor-pointer ${isLight ? 'text-navy-500 hover:text-emergency-500' : 'text-navy-300 hover:text-white'
                                        }`}
                                >
                                    Logout
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3 ml-2">
                            <Link
                                to="/login"
                                className={`text-sm font-medium transition-colors ${isLight ? 'text-navy-600 hover:text-emergency-500' : 'text-navy-200 hover:text-white'
                                    }`}
                            >
                                Login
                            </Link>
                            <Link
                                to="/register"
                                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-emergency-500 to-emergency-600 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all"
                            >
                                Sign Up
                            </Link>
                        </div>
                    )}
                </div>

                {/* Mobile hamburger */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="md:hidden p-2 rounded-lg hover:bg-navy-50 transition-colors"
                    aria-label="Toggle menu"
                >
                    <svg className={`w-6 h-6 ${isLight ? 'text-navy-700' : 'text-white'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        {mobileOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-navy-100 animate-fade-in-up">
                    <div className="px-4 py-4 space-y-3">
                        {navLinks.map((l) => (
                            <a
                                key={l.hash}
                                href={getHref(l.hash)}
                                onClick={() => setMobileOpen(false)}
                                className="block text-sm font-medium text-navy-600 hover:text-emergency-500 transition-colors"
                            >
                                {l.label}
                            </a>
                        ))}

                        <div className="border-t border-navy-100 pt-3 mt-3 space-y-3">
                            {isAuthenticated ? (
                                <>
                                    <Link
                                        to="/dashboard"
                                        onClick={() => setMobileOpen(false)}
                                        className="block text-sm font-medium text-navy-600 hover:text-emergency-500"
                                    >
                                        Dashboard
                                    </Link>
                                    <button
                                        onClick={() => { logout(); setMobileOpen(false) }}
                                        className="block w-full text-left text-sm font-medium text-navy-600 hover:text-emergency-500 cursor-pointer"
                                    >
                                        Logout ({user?.name})
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        onClick={() => setMobileOpen(false)}
                                        className="block text-sm font-medium text-navy-600 hover:text-emergency-500"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        to="/register"
                                        onClick={() => setMobileOpen(false)}
                                        className="block text-center px-5 py-2.5 rounded-full bg-gradient-to-r from-emergency-500 to-emergency-600 text-white text-sm font-semibold"
                                    >
                                        Sign Up
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    )
}
