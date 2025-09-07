import Link from "next/link";
import { SEO } from "../components/SEO";
import Head from "next/head";

export default function PricingPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "Is VOISPEND free?", acceptedAnswer: { "@type": "Answer", text: "Yes, the core web app is free. Premium features may be added later." } },
      { "@type": "Question", name: "Does voice input work offline?", acceptedAnswer: { "@type": "Answer", text: "Voice capture requires connectivity for accurate transcription. Manual entry is always available." } },
      { "@type": "Question", name: "Which platforms are supported?", acceptedAnswer: { "@type": "Answer", text: "VOISPEND runs on the web and iOS. Android is planned." } }
    ]
  };

  return (
    <>
      <SEO
        title="Pricing — VOISPEND"
        description="Start free. Upgrade to Pro when you need more: unlimited scans, advanced insights, and priority support."
        canonical="https://voispend.com/pricing"
      />
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </Head>
      <section className="py-16">
        <div className="container px-4 text-center">
          <h1 className="text-4xl font-bold mb-3">Simple pricing</h1>
          <p className="text-slate-600">Start free. Upgrade when you need more.</p>
        </div>
      </section>

      <section className="py-10">
        <div className="container grid md:grid-cols-3 gap-6 px-4">
          <div className="p-6 bg-white rounded-2xl shadow-md border relative">
            <span className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">Most popular</span>
            <h3 className="text-xl font-bold">Free</h3>
            <p className="text-4xl font-extrabold">€0</p>
            <ul className="mb-4 text-slate-700 text-sm list-disc pl-5">
              <li>Voice capture</li><li>Receipt scan (basic)</li><li>Core reports</li>
            </ul>
            <Link href="https://app.voispend.com" className="px-4 py-2 bg-teal-600 text-white rounded-lg">Use Web App</Link>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-md border">
            <h3 className="text-xl font-bold">Pro (coming soon)</h3>
            <p className="text-4xl font-extrabold">€4.99<span className="text-sm">/mo</span></p>
            <ul className="mb-4 text-slate-700 text-sm list-disc pl-5">
              <li>Advanced insights</li><li>Unlimited scans</li><li>Priority support</li>
            </ul>
            <a href="mailto:waitlist@voispend.com?subject=VOISPEND%20Pro%20Waitlist" className="px-4 py-2 border rounded-lg">Join waitlist</a>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-md border">
            <h3 className="text-xl font-bold">Teams (beta)</h3>
            <p className="text-4xl font-extrabold">Custom</p>
            <ul className="mb-4 text-slate-700 text-sm list-disc pl-5">
              <li>Shared categories</li><li>Exports & approvals</li><li>Admin controls</li>
            </ul>
            <a href="mailto:sales@voispend.com" className="px-4 py-2 border rounded-lg">Contact sales</a>
          </div>
        </div>
      </section>

      <section className="py-10 bg-slate-50">
        <div className="container px-4 max-w-3xl">
          <h2 className="text-2xl font-bold mb-4">FAQ</h2>
          <details className="mb-4 bg-white p-4 rounded-lg shadow-md"><summary className="cursor-pointer font-semibold">Is VOISPEND free?</summary><p>Yes, the core web app is free. Premium features may be added later.</p></details>
          <details className="mb-4 bg-white p-4 rounded-lg shadow-md"><summary className="cursor-pointer font-semibold">Does voice input work offline?</summary><p>Voice capture requires connectivity for accurate transcription. Manual entry is always available.</p></details>
          <details className="mb-4 bg-white p-4 rounded-lg shadow-md"><summary className="cursor-pointer font-semibold">Which platforms are supported?</summary><p>VOISPEND runs on the web and iOS. Android is planned.</p></details>
        </div>
      </section>
    </>
  );
}
