import { useState } from 'react'

/**
 * Contact — Frontend-only contact form (Name, Email, Message).
 */
export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' })
    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) =>
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

    const handleSubmit = (e) => {
        e.preventDefault()
        // TODO: Wire to backend in Phase 2+
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 4000)
        setForm({ name: '', email: '', message: '' })
    }

    return (
        <section id="contact" className="py-24 bg-navy-50/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Left — Info */}
                    <div>
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-emergency-50 text-emergency-600 mb-4">
                            Get In Touch
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold text-navy-800 mb-6">
                            Ready to Protect What Matters?
                        </h2>
                        <p className="text-navy-500 leading-relaxed mb-8">
                            Have a question, feedback, or want to learn more about ResqMe?
                            Drop us a message and we'll get back to you within 24 hours.
                        </p>

                        <div className="space-y-5">
                            {[
                                {
                                    icon: (
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                                        </svg>
                                    ),
                                    label: 'hello@resqme.in',
                                },
                                {
                                    icon: (
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 9c0 .778-.099 1.533-.284 2.253M3 9c0 .778.099 1.533.284 2.253" />
                                        </svg>
                                    ),
                                    label: 'resqme.in',
                                },
                            ].map((item) => (
                                <div key={item.label} className="flex items-center gap-3 text-navy-600">
                                    <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-emergency-500">
                                        {item.icon}
                                    </div>
                                    <span className="text-sm font-medium">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right — Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="bg-white rounded-2xl shadow-xl p-8 border border-navy-100"
                    >
                        {submitted && (
                            <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm font-medium">
                                ✅ Message sent! We'll get back to you soon.
                            </div>
                        )}

                        <div className="space-y-5">
                            {/* Name */}
                            <div>
                                <label htmlFor="contact-name" className="block text-sm font-medium text-navy-700 mb-1.5">
                                    Full Name
                                </label>
                                <input
                                    id="contact-name"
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
                                <label htmlFor="contact-email" className="block text-sm font-medium text-navy-700 mb-1.5">
                                    Email Address
                                </label>
                                <input
                                    id="contact-email"
                                    name="email"
                                    type="email"
                                    required
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="john@example.com"
                                    className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 focus:outline-none focus:ring-2 focus:ring-emergency-500/30 focus:border-emergency-500 transition"
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <label htmlFor="contact-message" className="block text-sm font-medium text-navy-700 mb-1.5">
                                    Message
                                </label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    rows="4"
                                    required
                                    value={form.message}
                                    onChange={handleChange}
                                    placeholder="Tell us how we can help..."
                                    className="w-full rounded-xl border border-navy-200 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 focus:outline-none focus:ring-2 focus:ring-emergency-500/30 focus:border-emergency-500 transition resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emergency-500 to-emergency-600 text-white font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition-all"
                            >
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    )
}
