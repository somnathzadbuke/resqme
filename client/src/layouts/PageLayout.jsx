import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

/**
 * PageLayout — Shared layout wrapper for standalone pages (non-landing).
 * Provides consistent navbar, footer, and top padding.
 */
export default function PageLayout({ title, children }) {
    return (
        <div className="min-h-screen bg-white text-navy-800">
            <Navbar />
            <main className="pt-24 pb-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Breadcrumb */}
                    <nav className="mb-8 text-sm text-navy-400">
                        <Link to="/" className="hover:text-emergency-500 transition-colors">Home</Link>
                        <span className="mx-2">›</span>
                        <span className="text-navy-700 font-medium">{title}</span>
                    </nav>

                    {/* Page heading */}
                    <h1 className="text-3xl sm:text-4xl font-bold text-navy-800 mb-2">{title}</h1>
                    <div className="w-16 h-1 rounded-full bg-gradient-to-r from-emergency-500 to-emergency-600 mb-10" />

                    {/* Page content */}
                    <div className="prose prose-navy max-w-none space-y-8 text-navy-600 leading-relaxed">
                        {children}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
