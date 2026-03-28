import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import { strategies } from "@/data/strategies";
import Footer from "@/components/Footer";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="Privacy Policy — TopTradingStrategy.com"
        description="Privacy policy for TopTradingStrategy.com. Learn how we collect, use, and protect your data when you visit our trading education website."
        canonicalPath="/privacy-policy"
        robots="noindex, follow"
      />
      <Navigation />

      <main className="container py-10 max-w-3xl">
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} />

        <h1 className="text-4xl font-bold text-white mb-2">Privacy Policy</h1>
        <p className="text-sm text-slate-500 mb-8">Last Updated: March 1, 2026</p>

        <div className="prose-custom space-y-8">
          <section>
            <h2 className="text-xl font-bold text-white mb-3">1. Introduction</h2>
            <p className="text-slate-300 leading-relaxed">
              TopTradingStrategy.com ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website toptradingstrategy.com (the "Site"). Please read this policy carefully. By using the Site, you consent to the practices described in this policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">2. Information We Collect</h2>
            <h3 className="text-lg font-semibold text-slate-200 mb-2">Automatically Collected Information</h3>
            <p className="text-slate-300 leading-relaxed mb-3">
              When you visit our Site, we may automatically collect certain information about your device and your visit, including:
            </p>
            <ul className="list-disc list-inside space-y-1 text-slate-300 ml-4">
              <li>Browser type and version</li>
              <li>Operating system</li>
              <li>Pages visited and time spent on pages</li>
              <li>Referring website addresses</li>
              <li>Approximate geographic location (country/region level)</li>
              <li>Device type (desktop, mobile, tablet)</li>
            </ul>

            <h3 className="text-lg font-semibold text-slate-200 mt-4 mb-2">Cookies and Tracking Technologies</h3>
            <p className="text-slate-300 leading-relaxed">
              We use privacy-focused analytics (Umami) to understand how visitors use our Site. Umami does not use cookies and does not collect personally identifiable information. We may also use cookies from third-party advertising partners (see Section 5).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">3. How We Use Your Information</h2>
            <p className="text-slate-300 leading-relaxed mb-3">We use the information we collect to:</p>
            <ul className="list-disc list-inside space-y-1 text-slate-300 ml-4">
              <li>Operate, maintain, and improve our Site</li>
              <li>Understand how visitors use our Site to improve content and user experience</li>
              <li>Monitor and analyze trends, usage, and activities</li>
              <li>Detect, prevent, and address technical issues</li>
              <li>Display relevant advertisements to support our free content</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">4. Information Sharing</h2>
            <p className="text-slate-300 leading-relaxed">
              We do not sell, trade, or otherwise transfer your personally identifiable information to third parties. We may share anonymous, aggregated usage data with analytics and advertising partners to improve our services and display relevant advertisements. We may disclose information if required by law, to protect our rights, or to comply with a legal process.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">5. Advertising</h2>
            <p className="text-slate-300 leading-relaxed mb-3">
              We display advertisements on our Site to support the creation of free educational trading content. Our advertising partners may use cookies and similar technologies to serve ads based on your browsing activity. These partners may include:
            </p>
            <ul className="list-disc list-inside space-y-1 text-slate-300 ml-4">
              <li>Google AdSense / Google Ad Manager</li>
              <li>Other programmatic advertising networks</li>
            </ul>
            <p className="text-slate-300 leading-relaxed mt-3">
              You can opt out of personalized advertising by visiting <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition">aboutads.info/choices</a> or <a href="https://optout.networkadvertising.org/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition">Network Advertising Initiative opt-out page</a>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">6. Third-Party Links</h2>
            <p className="text-slate-300 leading-relaxed">
              Our Site contains links to third-party websites, including educational resources, broker platforms, and trading tools. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">7. Data Security</h2>
            <p className="text-slate-300 leading-relaxed">
              We implement reasonable security measures to protect the information we collect. However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">8. Children's Privacy</h2>
            <p className="text-slate-300 leading-relaxed">
              Our Site is not intended for children under the age of 18. We do not knowingly collect personal information from children. Trading and investing involve financial risk and are not appropriate for minors.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">9. Your Rights</h2>
            <p className="text-slate-300 leading-relaxed mb-3">Depending on your jurisdiction, you may have the right to:</p>
            <ul className="list-disc list-inside space-y-1 text-slate-300 ml-4">
              <li>Access the personal data we hold about you</li>
              <li>Request correction or deletion of your personal data</li>
              <li>Object to or restrict processing of your personal data</li>
              <li>Withdraw consent where processing is based on consent</li>
              <li>Lodge a complaint with a supervisory authority</li>
            </ul>
            <p className="text-slate-300 leading-relaxed mt-3">
              To exercise these rights, contact us at <span className="text-blue-400">contact@toptradingstrategy.com</span>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">10. Changes to This Policy</h2>
            <p className="text-slate-300 leading-relaxed">
              We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated "Last Updated" date. Your continued use of the Site after changes are posted constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">11. Contact Us</h2>
            <p className="text-slate-300 leading-relaxed">
              If you have questions or concerns about this Privacy Policy, please contact us at:<br />
              <span className="text-blue-400">contact@toptradingstrategy.com</span>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
