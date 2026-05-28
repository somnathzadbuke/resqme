import { Link } from 'react-router-dom'
import PageLayout from '../layouts/PageLayout'

/**
 * Blog — Blog listing page with placeholder articles for ResqMe.
 */

const posts = [
    {
        id: 1,
        date: 'April 10, 2026',
        category: 'Safety',
        title: 'Why Every Rider Needs an Emergency QR Code',
        excerpt:
            'Road accidents are unpredictable. A simple QR sticker on your helmet can give paramedics instant access to your blood group, allergies, and emergency contacts — potentially saving your life.',
        readTime: '4 min read',
        gradient: 'from-emergency-500 to-emergency-600',
    },
    {
        id: 2,
        date: 'April 5, 2026',
        category: 'Pets',
        title: 'How QR Tags Are Reuniting Lost Pets with Their Owners',
        excerpt:
            'Traditional ID tags can fade or break. Discover how ResqMe\'s digital QR tags let anyone who finds your pet instantly reach you — no app needed, just a smartphone camera.',
        readTime: '3 min read',
        gradient: 'from-sky-500 to-sky-600',
    },
    {
        id: 3,
        date: 'March 28, 2026',
        category: 'Health',
        title: 'Elderly Safety: How QR Codes Can Help Seniors Live Independently',
        excerpt:
            'For senior citizens with chronic conditions, a QR-linked medical profile on their wristband gives doctors and neighbours quick access to critical health details.',
        readTime: '5 min read',
        gradient: 'from-navy-600 to-navy-700',
    },
    {
        id: 4,
        date: 'March 20, 2026',
        category: 'Technology',
        title: 'The Technology Behind ResqMe\'s Secure QR System',
        excerpt:
            'Learn how we use end-to-end encryption, granular visibility controls, and tamper-proof QR codes to keep your personal data safe while making it accessible in emergencies.',
        readTime: '6 min read',
        gradient: 'from-emergency-400 to-sky-500',
    },
    {
        id: 5,
        date: 'March 12, 2026',
        category: 'Stories',
        title: 'Real Story: How a QR Scan Saved a Cyclist in Pune',
        excerpt:
            'When Arjun was hit by a truck near Hinjawadi, a bystander scanned his helmet QR and called his wife within 30 seconds. The ambulance arrived with his blood group on file.',
        readTime: '3 min read',
        gradient: 'from-green-500 to-green-600',
    },
    {
        id: 6,
        date: 'March 1, 2026',
        category: 'Updates',
        title: 'ResqMe Launches Pet Protection Plans — Here\'s What\'s New',
        excerpt:
            'We\'re excited to announce dedicated QR profiles for pets — including breed info, vet contacts, vaccination records, and owner details. Available now for all users.',
        readTime: '2 min read',
        gradient: 'from-purple-500 to-purple-600',
    },
]

export default function Blog() {
    return (
        <PageLayout title="Blog">
            <p className="text-navy-500 text-lg mb-10">
                Stories, insights, and updates from the ResqMe team — helping you
                stay safe and informed.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
                {posts.map((post) => (
                    <article
                        key={post.id}
                        className="group rounded-2xl border border-navy-100 hover:border-transparent hover:shadow-xl transition-all duration-300 overflow-hidden"
                    >
                        {/* Colored top bar */}
                        <div className={`h-1.5 bg-gradient-to-r ${post.gradient}`} />

                        <div className="p-6">
                            <div className="flex items-center gap-3 text-xs text-navy-400 mb-3">
                                <span className="px-2.5 py-0.5 rounded-full bg-navy-50 font-medium text-navy-600">
                                    {post.category}
                                </span>
                                <span>{post.date}</span>
                                <span>·</span>
                                <span>{post.readTime}</span>
                            </div>

                            <h3 className="text-lg font-bold text-navy-800 group-hover:text-emergency-500 transition-colors mb-3 leading-snug">
                                {post.title}
                            </h3>

                            <p className="text-sm text-navy-500 leading-relaxed mb-4">
                                {post.excerpt}
                            </p>

                            <span className="inline-flex items-center text-sm font-semibold text-emergency-500 group-hover:gap-2 transition-all">
                                Read more
                                <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                </svg>
                            </span>
                        </div>
                    </article>
                ))}
            </div>

            <div className="text-center mt-12">
                <p className="text-navy-400 text-sm">
                    More articles coming soon. Stay tuned!
                </p>
            </div>
        </PageLayout>
    )
}
