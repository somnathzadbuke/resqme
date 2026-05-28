/**
 * UseCases — Three prominent use-case cards: Bike, Pet, Elderly.
 */

const cases = [
    {
        title: 'Bike Accidents',
        desc: 'A QR code on your helmet or bike lets passersby instantly call your emergency contacts and share your medical info with paramedics.',
        icon: (
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
                <circle cx="5.5" cy="17.5" r="3.5" />
                <circle cx="18.5" cy="17.5" r="3.5" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.5 14L9 6h6l2.5 4.5M9 14h6" />
            </svg>
        ),
        gradient: 'from-emergency-500 to-emergency-600',
        bg: 'bg-emergency-50',
        accent: 'text-emergency-500',
    },
    {
        title: 'Lost Pets',
        desc: 'Attach a QR tag to your pet\'s collar. If they wander off, the finder can scan and reach you immediately — no middleman needed.',
        icon: (
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3.75a.75.75 0 01.75-.75A2.25 2.25 0 0116.5 5.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904M14.25 9h2.25M5.904 18.75c.083.205.173.405.27.602.197.4-.078.898-.523.898h-.908c-.889 0-1.713-.518-1.972-1.368a12 12 0 01-.521-3.507c0-1.553.295-3.036.831-4.398C3.387 10.203 4.167 9.75 5 9.75h1.053c.472 0 .745.556.5.96a8.958 8.958 0 00-1.302 4.665c0 1.194.232 2.333.654 3.375z" />
            </svg>
        ),
        gradient: 'from-sky-500 to-sky-600',
        bg: 'bg-sky-50',
        accent: 'text-sky-500',
    },
    {
        title: 'Elderly Assistance',
        desc: 'For senior citizens, a QR code on their ID or wristband gives doctors and helpers fast access to medications, allergies, and family contacts.',
        icon: (
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
        ),
        gradient: 'from-navy-600 to-navy-700',
        bg: 'bg-navy-50',
        accent: 'text-navy-600',
    },
]

export default function UseCases() {
    return (
        <section id="use-cases" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-emergency-50 text-emergency-600 mb-4">
                        Who It's For
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-navy-800">
                        Use Cases
                    </h2>
                    <p className="mt-4 text-navy-500">
                        ResqMe adapts to protect anyone — on the road, at home, or on
                        four paws.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid md:grid-cols-3 gap-8">
                    {cases.map((c) => (
                        <div
                            key={c.title}
                            className="group relative rounded-2xl overflow-hidden bg-white border border-navy-100 hover:border-transparent hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                        >
                            {/* Colored top bar */}
                            <div className={`h-1.5 bg-gradient-to-r ${c.gradient}`} />

                            <div className="p-8">
                                <div
                                    className={`w-16 h-16 rounded-2xl ${c.bg} flex items-center justify-center ${c.accent} mb-6 group-hover:scale-110 transition-transform`}
                                >
                                    {c.icon}
                                </div>

                                <h3 className="text-xl font-bold text-navy-800 mb-3">
                                    {c.title}
                                </h3>
                                <p className="text-navy-500 leading-relaxed">{c.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
