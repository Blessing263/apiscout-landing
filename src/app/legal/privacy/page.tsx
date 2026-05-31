export default function PrivacyPage() {
  return (
    <section className="px-6 py-24">
      <div className="prose mx-auto max-w-3xl">
        <h1>Privacy Policy</h1>
        <p>Last updated: {new Date().getFullYear()}</p>
        <h2>1. Information We Collect</h2>
        <p>We collect information you provide when creating an account, including your name, email address, and organization name. We do not store the email addresses or IP addresses submitted to the Signup Risk API beyond the duration needed to process each request.</p>
        <h2>2. How We Use Information</h2>
        <p>We use your information to provide and improve the service, communicate with you about your account, and send billing-related communications.</p>
        <h2>3. Data Retention</h2>
        <p>API request data is retained for 30 days for billing and analytics purposes. Account data is retained until you delete your account.</p>
        <h2>4. Security</h2>
        <p>We implement industry-standard security measures including encryption at rest and in transit, API key hashing, and regular security audits.</p>
        <h2>5. Contact</h2>
        <p>For privacy-related inquiries, contact privacy@apiscout.net.</p>
      </div>
    </section>
  );
}
