import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all ${
        scrolled ? "glass" : "bg-transparent"
      }`}
    >
      <div className="container py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          {/* Replace with your logo image if you have one */}
          <img src="/assets/logo.png" alt="VOISPEND" className="h-7 w-7 rounded-lg" />
          <span className="font-semibold tracking-tight">VOISPEND</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/features" className="hover:opacity-80">Features</Link>
          <Link href="/pricing" className="hover:opacity-80">Pricing</Link>
          <Link href="/download" className="hover:opacity-80">Download</Link>
          <Link href="/privacy" className="hover:opacity-80">Privacy</Link>
        </nav>

        <Link
          href="/app"
          className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-medium shadow-soft hover:translate-y-[-1px] active:translate-y-0 transition"
        >
          Open Web App
        </Link>
      </div>
    </header>
  );
}
