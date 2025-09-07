import Image from "next/image";
import { SEO } from "../components/SEO";

export default function FeaturesPage() {
  return (
    <>
      <SEO
        title="Features — VOISPEND"
        description="Everything you need to track spending: voice input, receipt OCR, auto-categorization, clean reports, and exports."
        canonical="https://voispend.com/features"
      />
      <section className="py-16">
        <div className="container px-4 text-center">
          <h1 className="text-4xl font-bold mb-3">Everything you need to track spending</h1>
          <p className="text-slate-600">Record with your voice, scan receipts, organize by category and export reports.</p>
        </div>
      </section>

      <section className="py-10 bg-slate-50">
        <div className="container grid md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
          {[
            { i: "🔈", t: "Hands-free capture", d: "Fast, accurate speech-to-expense in your preferred language." },
            { i: "🏷️", t: "Auto-categorization", d: "Vendors and phrases map to categories you can edit anytime." },
            { i: "📥", t: "Imports & exports", d: "CSV export and imports from bank statements (beta)." },
            { i: "🔒", t: "Privacy first", d: "Encrypted in transit; you control your exports." },
            { i: "📈", t: "Smart insights", d: "Monthly totals, top categories & trends at a glance." },
            { i: "🌍", t: "Multi-currency", d: "Choose your currency and locale." }
          ].map((c) => (
            <div key={c.t} className="p-6 bg-white rounded-xl shadow-md">
              <h3 className="font-semibold">
                {c.i} {c.t}
              </h3>
              <p className="text-slate-600 text-sm">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16">
        <div className="container px-4">
          <h2 className="text-2xl font-bold mb-4 text-center">Screenshots</h2>
          <div className="flex gap-4 overflow-x-auto snap-x">
            <Image className="snap-start rounded-xl shadow-md" src="/assets/shot-home.png" alt="Home screen" width={280} height={560} />
            <Image className="snap-start rounded-xl shadow-md" src="/assets/shot-record.png" alt="Record screen" width={280} height={560} />
            <Image className="snap-start rounded-xl shadow-md" src="/assets/shot-reports.png" alt="Reports screen" width={280} height={560} />
          </div>
        </div>
      </section>
    </>
  );
}
