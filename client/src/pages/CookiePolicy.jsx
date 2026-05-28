import PageLayout from '../layouts/PageLayout'

/**
 * CookiePolicy — Cookie policy page for ResqMe.
 */
export default function CookiePolicy() {
    return (
        <PageLayout title="Cookie Policy">
            <p className="text-sm text-navy-400 italic">Last updated: April 14, 2026</p>

            <section>
                <h2 className="text-xl font-semibold text-navy-800 mb-3">1. What Are Cookies?</h2>
                <p>
                    Cookies are small text files stored on your device when you visit a website.
                    They help websites remember your preferences, keep you logged in, and understand
                    how you interact with the platform. ResqMe uses cookies to enhance your experience
                    and improve our Service.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-semibold text-navy-800 mb-3">2. Types of Cookies We Use</h2>

                <div className="overflow-x-auto mt-4">
                    <table className="w-full text-sm border border-navy-200 rounded-xl overflow-hidden">
                        <thead>
                            <tr className="bg-navy-50">
                                <th className="text-left px-4 py-3 font-semibold text-navy-700 border-b border-navy-200">Type</th>
                                <th className="text-left px-4 py-3 font-semibold text-navy-700 border-b border-navy-200">Purpose</th>
                                <th className="text-left px-4 py-3 font-semibold text-navy-700 border-b border-navy-200">Duration</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-navy-100">
                                <td className="px-4 py-3 font-medium text-navy-800">Essential</td>
                                <td className="px-4 py-3">Required for login, session management, and security. The site cannot function properly without these.</td>
                                <td className="px-4 py-3">Session</td>
                            </tr>
                            <tr className="border-b border-navy-100 bg-navy-50/50">
                                <td className="px-4 py-3 font-medium text-navy-800">Functional</td>
                                <td className="px-4 py-3">Remember your preferences such as language, theme, and QR display settings.</td>
                                <td className="px-4 py-3">1 year</td>
                            </tr>
                            <tr className="border-b border-navy-100">
                                <td className="px-4 py-3 font-medium text-navy-800">Analytics</td>
                                <td className="px-4 py-3">Help us understand usage patterns, popular features, and page performance (via Google Analytics).</td>
                                <td className="px-4 py-3">2 years</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-3 font-medium text-navy-800">Marketing</td>
                                <td className="px-4 py-3">Currently not used. If introduced, we will update this policy and seek your consent.</td>
                                <td className="px-4 py-3">—</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section>
                <h2 className="text-xl font-semibold text-navy-800 mb-3">3. Third-Party Cookies</h2>
                <p>
                    Some cookies may be set by third-party services integrated into our platform, such
                    as Google Analytics. These services have their own cookie and privacy policies.
                    We do not control third-party cookies but ensure we only partner with reputable
                    providers who comply with applicable data protection regulations.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-semibold text-navy-800 mb-3">4. Managing Your Cookie Preferences</h2>
                <p>You can control cookies through:</p>
                <ul className="list-disc list-inside space-y-2 mt-3 ml-4">
                    <li><strong>Browser Settings:</strong> Most browsers allow you to block or delete cookies via their settings menu.</li>
                    <li><strong>Our Cookie Banner:</strong> When implemented, you can adjust your preferences directly on resqme.in.</li>
                    <li><strong>Opt-Out Links:</strong> For analytics, you can use <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-emergency-500 hover:underline">Google Analytics Opt-out</a>.</li>
                </ul>
                <p className="mt-3">
                    Please note that disabling essential cookies may prevent you from using certain
                    features of the Service, such as logging in or accessing your dashboard.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-semibold text-navy-800 mb-3">5. Updates to This Policy</h2>
                <p>
                    We may update this Cookie Policy from time to time. Changes will be posted on this
                    page with an updated revision date. We encourage you to review this page
                    periodically.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-semibold text-navy-800 mb-3">6. Contact Us</h2>
                <p>
                    If you have questions about our use of cookies, please contact us at{' '}
                    <a href="mailto:privacy@resqme.in" className="text-emergency-500 hover:underline font-medium">
                        privacy@resqme.in
                    </a>.
                </p>
            </section>
        </PageLayout>
    )
}
