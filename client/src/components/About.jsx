/**
 * About — Vision statement section.
 */
export default function About() {
    return (
        <section id="about" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left — Visual */}
                    <div className="relative flex justify-center">
                        <div className="absolute -inset-8 bg-gradient-to-br from-emergency-100 to-sky-100 rounded-3xl -rotate-2" />
                        <div className="relative bg-white rounded-2xl shadow-xl p-8 sm:p-10">
                            {/* Mission visual */}
                            <div className="grid grid-cols-3 gap-4 mb-6">
                                {[
                                    { emoji: '🏍️', label: 'Riders' },
                                    { emoji: '🐾', label: 'Pets' },
                                    { emoji: '👴', label: 'Elderly' },
                                ].map((item) => (
                                    <div
                                        key={item.label}
                                        className="text-center p-4 rounded-xl bg-navy-50 hover:bg-emergency-50 transition-colors"
                                    >
                                        <span className="text-3xl">{item.emoji}</span>
                                        <p className="text-xs font-medium text-navy-600 mt-2">{item.label}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="flex items-center gap-3 p-4 rounded-xl bg-green-50 border border-green-200">
                                <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-semibold text-green-800 text-sm">Protection Active</p>
                                    <p className="text-xs text-green-600">Your loved ones are covered</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right — Copy */}
                    <div>
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-navy-100 text-navy-600 mb-4">
                            Our Mission
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold text-navy-800 mb-6">
                            Save Lives Through Technology
                        </h2>
                        <p className="text-navy-500 leading-relaxed mb-6">
                            Every year, thousands of accident victims lose precious minutes
                            because bystanders don't know whom to call or what medical
                            conditions the person has. ResqMe bridges that gap with a simple
                            QR scan.
                        </p>
                        <p className="text-navy-500 leading-relaxed mb-8">
                            Our vision is a world where no emergency goes unanswered — where
                            technology empowers every passerby to become a first responder.
                            Whether it's a rider on a highway, a lost pet in a neighbourhood,
                            or an elderly person who needs help, ResqMe is there.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4">
                            {[
                                { value: '2,500+', label: 'Users Protected' },
                                { value: '<2s', label: 'QR Load Time' },
                                { value: '24/7', label: 'Always Available' },
                            ].map((s) => (
                                <div key={s.label} className="text-center p-4 rounded-xl bg-navy-50">
                                    <p className="text-2xl font-bold bg-gradient-to-r from-emergency-500 to-sky-500 bg-clip-text text-transparent">
                                        {s.value}
                                    </p>
                                    <p className="text-xs text-navy-500 mt-1">{s.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
