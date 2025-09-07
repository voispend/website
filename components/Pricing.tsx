export default function Pricing() {
    const tiers = [
      {
        name: "Free",
        price: "€0",
        features: ["Voice capture", "Receipt scan (basic)", "Core reports"],
        cta: { text: "Use Web App", href: "/app" },
        badge: "Most popular",
      },
      {
        name: "Pro (soon)",
        price: "€4.99/mo",
        features: ["Advanced insights", "Unlimited scans", "Priority support"],
        cta: { text: "Join waitlist", href: "#waitlist" },
      },
      {
        name: "Teams (beta)",
        price: "Custom",
        features: ["Shared categories", "Exports & approvals", "Admin controls"],
        cta: { text: "Contact sales", href: "mailto:support@voispend.com" },
      },
    ];
  
    return (
      <section id="pricing" className="py-24 bg-slate-50">
        <div className="container">
          <h2 className="text-center text-3xl md:text-4xl font-extrabold">Simple pricing</h2>
          <p className="text-center mt-2 text-slate-600">
            Start free. Upgrade when you need more.
          </p>
  
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {tiers.map((t, idx) => (
              <div key={t.name} className="glass rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{t.name}</h3>
                  {t.badge && (
                    <span className="text-xs px-2 py-1 rounded-full bg-emerald-600 text-white">
                      {t.badge}
                    </span>
                  )}
                </div>
  
                <div className="mt-4 text-3xl font-extrabold">{t.price}</div>
  
                <ul className="mt-4 space-y-2 text-slate-700">
                  {t.features.map((f) => (
                    <li key={f}>• {f}</li>
                  ))}
                </ul>
  
                <a
                  href={t.cta.href}
                  className={`mt-6 inline-block px-4 py-2 rounded-xl ${
                    idx === 0 ? "bg-emerald-600 text-white" : "glass"
                  }`}
                >
                  {t.cta.text}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  