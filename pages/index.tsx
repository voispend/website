import Head from "next/head";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";
import Screenshots from "../components/Screenshots";
import Pricing from "../components/Pricing";
import AppStoreShots from "../components/AppStoreShots";

export default function Home() {
  const features = [
    { icon: "🎙️", title: "Hands-free capture", desc: "Speak in your language; we do the rest." },
    { icon: "🧠", title: "Auto-categorization", desc: "Vendors map to categories you control." },
    { icon: "🧾", title: "Receipt scan", desc: "Fast OCR with smart hints." },
    { icon: "📊", title: "Smart insights", desc: "Totals, trends & top categories." },
    { icon: "🌍", title: "Multi-currency", desc: "Pick your currency & locale." },
    { icon: "🔒", title: "Privacy first", desc: "Encrypted in transit; you own exports." },
  ];

  return (
    <>
      <Head>
        <title>VOISPEND — Spend. Speak. Track.</title>
        <meta
          name="description"
          content="Voice-first expense tracking with receipt scan & smart insights."
        />
      </Head>

      <main>
        <Hero />

        <section id="features" className="section bg-white">
          <div className="container">
            <h2 className="text-center text-3xl md:text-4xl font-extrabold">
              Everything you need to track spending
            </h2>
            <p className="mt-2 text-center text-slate-600">
              Record with your voice, scan receipts, organize & export.
            </p>

            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f) => (
                <FeatureCard
                  key={f.title}
                  icon={<span aria-hidden>{f.icon}</span>}
                  title={f.title}
                  desc={f.desc}
                />
              ))}
            </div>
          </div>
        </section>

        <Screenshots />
        <Pricing />
      </main>
    </>
  );
}

