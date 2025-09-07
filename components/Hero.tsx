import { motion } from "framer-motion";
import PhoneFrame from "./PhoneFrame";

export default function Hero() {
  return (
    <section className="relative pt-28">
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 bg-grid opacity-20 mix-blend-overlay" />

      <div className="relative container py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="text-white">
          <motion.h1
            className="text-4xl md:text-5xl font-extrabold leading-tight"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Your Money. Your Voice.
          </motion.h1>

          <motion.p
            className="mt-4 text-white/90 max-w-xl"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            Record expenses hands-free, scan receipts, and get smart reports — fast, private, and delightful.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <a href="/app" className="px-5 py-3 rounded-2xl bg-white text-slate-900 font-semibold shadow-soft hover:translate-y-[-1px] transition">
              Open Web App
            </a>
            <a href="/features" className="px-5 py-3 rounded-2xl glass text-white hover:bg-white/20 transition">
              See features
            </a>
          </motion.div>

          <div className="mt-8 flex items-center gap-6 text-white/80 text-sm">
            <span>🔒 Privacy-first</span>
            <span>⚡ Fast & accurate</span>
            <span>🌍 Multi-currency</span>
          </div>
        </div>

        {/* Anchored app mock — cropped to the top for impact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center"
        >
          <PhoneFrame src="/assets/hero-dashboard.png" alt="VOISPEND dashboard" crop="top" width={460} />
        </motion.div>
      </div>
    </section>
  );
}
