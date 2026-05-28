/**
 * Footer — Domain, social placeholders, copyright, and back-to-top.
 * Uses React Router <Link> for internal pages, anchor <a> for landing sections.
 */
import { Link, useLocation } from 'react-router-dom'

const footerLinks = {
    Product: [
        { label: 'How It Works', href: '/#how-it-works', type: 'anchor' },
        { label: 'Features', href: '/#features', type: 'anchor' },
        { label: 'Use Cases', href: '/#use-cases', type: 'anchor' },
    ],
    Company: [
        { label: 'About', href: '/#about', type: 'anchor' },
        { label: 'Contact', href: '/#contact', type: 'anchor' },
        { label: 'Blog', href: '/blog', type: 'route' },
    ],
    Legal: [
        { label: 'Privacy Policy', href: '/privacy-policy', type: 'route' },
        { label: 'Terms of Service', href: '/terms-of-service', type: 'route' },
        { label: 'Cookie Policy', href: '/cookie-policy', type: 'route' },
    ],
}

const socialIcons = [
    {
        label: 'Twitter',
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
            </svg>
        ),
    },
    {
        label: 'Instagram',
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
            </svg>
        ),
    },
    {
        label: 'LinkedIn',
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
        ),
    },
]

/**
 * FooterLink — Renders either a React Router <Link> or an anchor <a>
 * depending on the link type.
 */
function FooterLink({ link }) {
    const location = useLocation()

    // For anchor links (landing page sections), if we're on a sub-page,
    // navigate to home first then scroll to section.
    if (link.type === 'anchor') {
        const isHome = location.pathname === '/'
        const href = isHome ? link.href.replace('/', '') : link.href
        return (
            <a
                href={href}
                className="text-sm text-navy-400 hover:text-white transition-colors"
            >
                {link.label}
            </a>
        )
    }

    // Internal route links
    return (
        <Link
            to={link.href}
            className="text-sm text-navy-400 hover:text-white transition-colors"
        >
            {link.label}
        </Link>
    )
}

export default function Footer() {
    return (
        <footer className="bg-navy-900 text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
                    {/* Brand column */}
                    <div className="lg:col-span-2">
                        <Link to="/" className="flex items-center gap-2 mb-4 group">
                            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emergency-500 to-emergency-600 flex items-center justify-center">
                                <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="3" width="7" height="7" rx="1" />
                                    <rect x="14" y="3" width="7" height="7" rx="1" />
                                    <rect x="3" y="14" width="7" height="7" rx="1" />
                                    <path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 18h.01M18 14h.01" />
                                </svg>
                            </div>
                            <span className="text-xl font-bold">ResqMe</span>
                        </Link>
                        <p className="text-sm text-navy-300 max-w-xs leading-relaxed mb-6">
                            Empowering bystanders to save lives with a single QR scan.
                            Protecting riders, pets, and the elderly — 24/7.
                        </p>
                        <div className="flex gap-3">
                            {socialIcons.map((s) => (
                                <a
                                    key={s.label}
                                    href="#"
                                    aria-label={s.label}
                                    className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-navy-300 hover:bg-emergency-500 hover:text-white transition-colors"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-navy-300">
                                {title}
                            </h4>
                            <ul className="space-y-2.5">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <FooterLink link={link} />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-navy-400">
                        © {new Date().getFullYear()} ResqMe — resqme.in. All rights reserved.
                    </p>
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="text-xs text-navy-400 hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
                    >
                        Back to top
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </footer>
    )
}
