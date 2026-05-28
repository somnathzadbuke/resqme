/**
 * Hero — Full-viewport hero section with tagline, CTA buttons, and an illustration.
 */
export default function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center overflow-hidden pt-16"
        >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700" />
            {/* Decorative blobs */}
            <div className="absolute top-20 -left-40 w-96 h-96 bg-emergency-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-0 w-80 h-80 bg-sky-500/15 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center py-20">
                {/* Left — Copy */}
                <div className="text-center lg:text-left">
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-emergency-500/20 text-emergency-300 mb-6 animate-fade-in-up">
                        Life-Saving Technology
                    </span>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-white animate-fade-in-up delay-100">
                        Scan. Connect.
                        <br />
                        <span className="bg-gradient-to-r from-emergency-400 to-emergency-500 bg-clip-text text-transparent">
                            Save Lives.
                        </span>
                    </h1>

                    <p className="mt-6 text-lg text-navy-200 max-w-xl mx-auto lg:mx-0 animate-fade-in-up delay-200">
                        ResqMe provides a unique QR code for bike owners, pet owners, and
                        the elderly — giving bystanders instant access to emergency contacts
                        and critical medical info when every second counts.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start animate-fade-in-up delay-300">
                        <a
                            href="#contact"
                            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-emergency-500 to-emergency-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all animate-pulse-glow"
                        >
                            Get Started
                        </a>
                        <a
                            href="#how-it-works"
                            className="px-8 py-3.5 rounded-full border-2 border-white/25 text-white font-semibold hover:bg-white/10 transition-all"
                        >
                            How It Works
                        </a>
                    </div>

                    {/* Trust badges */}
                    <div className="mt-10 flex items-center gap-6 justify-center lg:justify-start animate-fade-in-up delay-400">
                        <div className="flex -space-x-2">
                            {[1, 2, 3, 4].map((_i) => (
                                <div
                                    key={_i}
                                    className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-navy-500 border-2 border-navy-800"
                                />
                            ))}
                        </div>
                        <p className="text-sm text-navy-300">
                            <span className="text-white font-bold">2,500+</span> lives
                            protected
                        </p>
                    </div>
                </div>

                {/* Right — Illustration / Visual */}
                <div className="flex justify-center animate-fade-in-up delay-300">
                    <div className="relative">
                        {/* Glowing backdrop ring */}
                        <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-emergency-500/20 to-sky-500/20 blur-2xl" />

                        {/* Card */}
                        <div className="relative glass-card p-8 sm:p-10 rounded-3xl animate-float">
                            {/* QR Code placeholder visual */}
                            <div className="w-56 h-56 sm:w-64 sm:h-64 mx-auto bg-white rounded-2xl p-4 shadow-xl">
                                <div className="w-full h-full grid grid-cols-8 grid-rows-8 gap-0.5">
                                    {/* Simulated QR pattern */}
                                    {Array.from({ length: 64 }).map((_, i) => {
                                        const isCorner =
                                            (i < 3 || (i >= 5 && i < 8)) && (Math.floor(i / 8) < 3) ||
                                            (i % 8 < 3 && Math.floor(i / 8) >= 5) ||
                                            (i % 8 >= 5 && Math.floor(i / 8) < 3)
                                        const isRandom = Math.sin(i * 7.3) > 0.2
                                        return (
                                            <div
                                                key={i}
                                                className={`rounded-sm ${isCorner
                                                    ? 'bg-navy-800'
                                                    : isRandom
                                                        ? 'bg-navy-700'
                                                        : 'bg-navy-100'
                                                    }`}
                                            />
                                        )
                                    })}
                                </div>
                            </div>

                            {/* Labels */}
                            <div className="mt-6 text-center">
                                <p className="text-white font-bold text-lg">Emergency QR</p>
                                <p className="text-navy-300 text-sm mt-1">
                                    Scan to save a life
                                </p>
                            </div>

                            {/* Floating badges */}
                            <div className="absolute -top-4 -right-4 px-3 py-1.5 rounded-full bg-green-500 text-white text-xs font-bold shadow-lg">
                                ✓ Active
                            </div>
                            <div className="absolute -bottom-3 -left-3 px-3 py-1.5 rounded-full bg-sky-500 text-white text-xs font-bold shadow-lg">
                                🏥 Medical Info
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                <svg className="w-6 h-6 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
            </div>
        </section>
    )
}
