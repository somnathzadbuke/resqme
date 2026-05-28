import PageLayout from '../layouts/PageLayout'

/**
 * PrivacyPolicy — Full privacy policy page for ResqMe.
 */
export default function PrivacyPolicy() {
    return (
        <PageLayout title="Privacy Policy">
            <p className="text-sm text-navy-400 italic">Last updated: April 14, 2026</p>

            <section>
                <h2 className="text-xl font-semibold text-navy-800 mb-3">1. Introduction</h2>
                <p>
                    Welcome to ResqMe ("we", "our", or "us"). We are committed to protecting your
                    personal information and your right to privacy. This Privacy Policy explains how
                    we collect, use, disclose, and safeguard your information when you use our
                    platform at resqme.in and the ResqMe mobile-accessible QR scanning service.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-semibold text-navy-800 mb-3">2. Information We Collect</h2>
                <p>We collect information that you voluntarily provide when you register, including:</p>
                <ul className="list-disc list-inside space-y-2 mt-3 ml-4">
                    <li><strong>Personal Identity:</strong> Full name, profile photo (optional), and date of birth.</li>
                    <li><strong>Emergency Contacts:</strong> Names, phone numbers, and relationship to you.</li>
                    <li><strong>Medical Information:</strong> Blood group, known allergies, chronic conditions, and current medications.</li>
                    <li><strong>Account Credentials:</strong> Email address and hashed password.</li>
                    <li><strong>Device Data:</strong> IP address, browser type, and access timestamps for security purposes.</li>
                </ul>
            </section>

            <section>
                <h2 className="text-xl font-semibold text-navy-800 mb-3">3. How We Use Your Information</h2>
                <p>Your data is used exclusively for:</p>
                <ul className="list-disc list-inside space-y-2 mt-3 ml-4">
                    <li>Displaying limited emergency information when your QR code is scanned.</li>
                    <li>Enabling account management and profile updates.</li>
                    <li>Sending critical security and service notifications.</li>
                    <li>Improving platform reliability, performance, and security.</li>
                </ul>
                <p className="mt-3">
                    We <strong>never</strong> sell, rent, or trade your personal information to third parties
                    for marketing or advertising purposes.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-semibold text-navy-800 mb-3">4. QR Code Data Visibility</h2>
                <p>
                    When someone scans your ResqMe QR code, they see <strong>only</strong> the information
                    you have explicitly chosen to share. Sensitive data such as your full address,
                    financial information, or account credentials are never exposed via QR scans.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-semibold text-navy-800 mb-3">5. Data Security</h2>
                <p>
                    We implement industry-standard security measures including AES-256 encryption at
                    rest, TLS 1.3 encryption in transit, and regular third-party security audits. Access
                    to personal data is restricted to authorised personnel on a need-to-know basis.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-semibold text-navy-800 mb-3">6. Data Retention</h2>
                <p>
                    We retain your personal data for as long as your account is active. Upon account
                    deletion, all personally identifiable information is permanently erased within
                    30 days, except where retention is required by applicable law.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-semibold text-navy-800 mb-3">7. Your Rights</h2>
                <p>You have the right to:</p>
                <ul className="list-disc list-inside space-y-2 mt-3 ml-4">
                    <li>Access, correct, or delete your personal data at any time.</li>
                    <li>Export your data in a machine-readable format.</li>
                    <li>Withdraw consent for optional data processing.</li>
                    <li>Lodge a complaint with a data protection authority.</li>
                </ul>
            </section>

            <section>
                <h2 className="text-xl font-semibold text-navy-800 mb-3">8. Third-Party Services</h2>
                <p>
                    We may use third-party analytics (e.g., Google Analytics) and hosting providers.
                    These services have their own privacy policies and we encourage you to review them.
                    We do not share identifiable medical data with any third-party service.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-semibold text-navy-800 mb-3">9. Changes to This Policy</h2>
                <p>
                    We may update this Privacy Policy periodically. We will notify you of material
                    changes via email or an in-app notification. Continued use of ResqMe after changes
                    constitutes acceptance of the updated policy.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-semibold text-navy-800 mb-3">10. Contact Us</h2>
                <p>
                    If you have questions about this Privacy Policy, please contact us at{' '}
                    <a href="mailto:privacy@resqme.in" className="text-emergency-500 hover:underline font-medium">
                        privacy@resqme.in
                    </a>.
                </p>
            </section>
        </PageLayout>
    )
}
