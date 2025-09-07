import { SEO } from "../components/SEO";

export default function Privacy() {
  return (
    <>
      <SEO
        title="Privacy Policy — VOISPEND"
        description="Your privacy matters. Learn what we collect, how we process data, and your choices."
        canonical="https://voispend.com/privacy"
      />
      <main className="py-14">
        <section className="bg-gradient-to-r from-brand2 to-brand text-white py-14">
          <div className="container px-4">
            <h1 className="text-4xl font-extrabold">Privacy Policy</h1>
            <p className="opacity-90">Last updated: {new Date().toLocaleDateString()}</p>
          </div>
        </section>
        <div className="container px-4 py-8">
          <div className="bg-white rounded-xl shadow-md p-6 border">
            <h2 className="font-semibold text-xl">What we collect</h2>
            <ul className="list-disc pl-5 text-slate-700 mt-2">
              <li><strong>Account data</strong> (email, name).</li>
              <li><strong>Expense data</strong> you add (amounts, vendors, categories, dates).</li>
              <li><strong>Voice & receipt inputs</strong> for transcription/OCR processing.</li>
              <li><strong>Usage data</strong> for performance and reliability (aggregated).</li>
            </ul>
            <h2 className="font-semibold text-xl mt-6">How we use data</h2>
            <p>To provide the service, improve accuracy, and secure your account.</p>
            <h2 className="font-semibold text-xl mt-6">Processing & storage</h2>
            <ul className="list-disc pl-5 text-slate-700 mt-2">
              <li>Encrypted in transit; stored with industry providers in the EU/US.</li>
              <li>Voice/receipt processing via vetted subprocessors.</li>
            </ul>
            <h2 className="font-semibold text-xl mt-6">Your controls</h2>
            <ul className="list-disc pl-5 text-slate-700 mt-2">
              <li>Export expenses anytime (CSV).</li>
              <li>Delete your account: <a href="mailto:support@voispend.com" className="text-brand">support@voispend.com</a></li>
              <li>Opt-out of marketing communications.</li>
            </ul>
          </div>
        </div>
      </main>
    </>
  );
}
