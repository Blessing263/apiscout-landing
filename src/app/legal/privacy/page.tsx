
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "APIScout privacy policy. What data we collect, how we use it, payment processing via Stripe, data retention, and your rights.",
  alternates: { canonical: `https://apiscout.net/legal/privacy` },
};
export default function PrivacyPage() {
  return (
    <section className="px-6 py-24">
      <div className="prose mx-auto max-w-3xl">
        <h1>Privacy Policy</h1>
        <p>Last updated: {new Date().getFullYear()}</p>

        <h2>1. Data Controller</h2>
        <p>
          The data controller for personal data processed through this service is{' '}
          <strong>Pro Outsource Ltd</strong> (trading as APIScout), a company registered in
          England and Wales (company number 16166040), registered office Unit 82a James
          Carter Road, Bury St Edmunds, England, IP28 7DE. For any privacy questions or to
          exercise your data rights, contact{' '}
          <a href="mailto:privacy@apiscout.net">privacy@apiscout.net</a>.
        </p>

        <h2>2. Information We Collect</h2>
        <p>We collect information you provide when creating an account, including your name, email address, and organization name. We do not store the email addresses or IP addresses submitted to the Signup Risk API beyond the duration needed to process each request.</p>

        <h2>3. How We Use Information</h2>
        <p>We use your information to provide and improve the service, communicate with you about your account, and send billing-related communications. We rely on the performance of our contract with you, and our legitimate interests in operating and securing the service, as the lawful bases for this processing.</p>

        <h2>4. Payment Processing</h2>
        <p>Payments are processed by Stripe, Inc., acting as our payment processor. Your full card details are entered with Stripe and are not stored on our systems; we retain only limited billing records (such as plan, amounts, and transaction references) needed to provide the service and meet our legal obligations.</p>

        <h2>5. Data Retention</h2>
        <p>API request data is retained for 30 days for billing and analytics purposes. Account data is retained until you delete your account, save for records we are required to keep by law.</p>

        <h2>6. Security</h2>
        <p>We implement industry-standard security measures including encryption at rest and in transit, API key hashing, and regular security audits.</p>

        <h2>7. Your Rights</h2>
        <p>If you are in the UK or EEA, you have rights under data protection law to access, correct, delete, or restrict the processing of your personal data, and to data portability. To exercise these rights contact <a href="mailto:privacy@apiscout.net">privacy@apiscout.net</a>. You also have the right to complain to the UK Information Commissioner&apos;s Office (ICO) at ico.org.uk.</p>

        <h2>8. Contact</h2>
        <p>For privacy-related inquiries, contact <a href="mailto:privacy@apiscout.net">privacy@apiscout.net</a>.</p>
      </div>
    </section>
  );
}
