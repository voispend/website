export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 mt-20">
      <div className="container py-12 grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-emerald-500" />
            <span className="font-semibold">VOISPEND</span>
          </div>
          <p className="mt-3 text-slate-400">Spend. Speak. Track.</p>
        </div>

        <div>
          <h4 className="font-semibold">Product</h4>
          <ul className="mt-3 space-y-2 text-slate-400">
            <li><a href="/features">Features</a></li>
            <li><a href="/pricing">Pricing</a></li>
            <li><a href="/download">Download</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold">Company</h4>
          <ul className="mt-3 space-y-2 text-slate-400">
            <li><a href="/privacy">Privacy</a></li>
            <li><a href="/terms">Terms</a></li>
            <li><a href="mailto:support@voispend.com">Support</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold">Get the app</h4>
          <ul className="mt-3 space-y-2 text-slate-400">
            <li><a href="/app">Open Web App</a></li>
            <li><span className="opacity-70">iOS (coming soon)</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} VOISPEND. All rights reserved.
      </div>
    </footer>
  );
}
