/**
 * HowItWorks — Four-step visual process section.
 * Register → Generate QR → Attach → Scan during emergency.
 */

const steps = [
    {
        num: '01',
        title: 'Register & Create Profile',
        desc: 'Sign up and fill in your emergency contacts, medical details, and basic identity info.',
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
        ),
    },
    {
        num: '02',
        title: 'Generate QR Code',
        desc: 'Instantly generate a unique, tamper-proof QR code linked to your secure emergency profile.',
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 14.625v2.25m0 3v.75m3-6v6.75m3-3.75v3.75m-6-6h.008v.008H13.5v-.008zm3 0h.008v.008H16.5v-.008zm3 0h.008v.008H19.5v-.008z" />
            </svg>
        ),
    },
    {
        num: '03',
        title: 'Attach QR to Bike / Pet / ID',
        desc: 'Print or stick your QR code on your helmet, pet collar, or personal ID card.',
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.07-9.07l4.5-4.5a4.5 4.5 0 016.364 6.364l-1.757 1.757" />
            </svg>
        ),
    },
    {
        num: '04',
        title: 'Scan During Emergency',
        desc: 'Anyone can scan the QR with their phone camera — no app needed — and get instant access to your emergency info.',
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
            </svg>
        ),
    },
]

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 bg-navy-50/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-sky-100 text-sky-700 mb-4">
                        Simple Process
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-navy-800">
                        How It Works
                    </h2>
                    <p className="mt-4 text-navy-500">
                        Four simple steps to protect your loved ones in an emergency.
                    </p>
                </div>

                {/* Steps grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, idx) => (
                        <div
                            key={step.num}
                            className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-navy-100"
                        >
                            {/* Step number */}
                            <span className="absolute -top-3 -left-3 w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-emergency-500 to-emergency-600 text-white text-sm font-bold shadow-md">
                                {step.num}
                            </span>

                            {/* Icon */}
                            <div className="w-14 h-14 rounded-xl bg-navy-50 flex items-center justify-center text-navy-600 group-hover:bg-emergency-50 group-hover:text-emergency-500 transition-colors mb-4 mt-2">
                                {step.icon}
                            </div>

                            <h3 className="text-lg font-semibold text-navy-800 mb-2">
                                {step.title}
                            </h3>
                            <p className="text-sm text-navy-500 leading-relaxed">
                                {step.desc}
                            </p>

                            {/* Connector line (hidden on last item) */}
                            {idx < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 border-t-2 border-dashed border-navy-200" />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
