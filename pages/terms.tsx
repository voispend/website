import { SEO } from "../components/SEO";

export default function Terms() {
  return (
    <>
      <SEO
        title="Terms of Service — VOISPEND"
        description="The legal terms that govern using VOISPEND."
        canonical="https://voispend.com/terms"
      />
      <main className="py-14">
        <section className="bg-gradient-to-r from-brand2 to-brand text-white py-14">
          <div className="container px-4">
            <h1 className="text-4xl font-extrabold">Terms of Service</h1>
            <p className="opacity-90">Last updated: {new Date().toLocaleDateString()}</p>
          </div>
        </section>
        <div className="container px-4 py-8">
          <div className="bg-white rounded-xl shadow-md p-6 border">
            <h2 className="font-semibold text-xl">1. Agreement</h2>
            <p>By using VOISPEND (the “Service”), you agree to these Terms.</p>
            <h2 className="font-semibold text-xl mt-6">2. License</h2>
            <p>Personal, non-transferable license to use the Service.</p>
            <h2 className="font-semibold text-xl mt-6">3. Acceptable use</h2>
            <p>No illegal activity, scraping, reverse engineering, or abuse of limits.</p>
            <h2 className="font-semibold text-xl mt-6">4. Fees</h2>
            <p>Free tier available; paid plans may be introduced. Taxes may apply.</p>
            <h2 className="font-semibold text-xl mt-6">5. Content</h2>
            <p>You retain rights to your data. You grant us a license to process it to provide the Service.</p>
            <h2 className="font-semibold text-xl mt-6">6. Disclaimers</h2>
            <p>Service provided “as is”; we disclaim warranties to the maximum extent permitted by law.</p>
            <h2 className="font-semibold text-xl mt-6">7. Liability</h2>
            <p>We are not liable for indirect or consequential damages.</p>
            <h2 className="font-semibold text-xl mt-6">8. Termination</h2>
            <p>You may stop using the Service at any time; we may terminate for breach.</p>
            <h2 className="font-semibold text-xl mt-6">9. Governing law</h2>
            <p>To be specified based on your domicile.</p>
            <h2 className="font-semibold text-xl mt-6">10. Contact</h2>
            <p><a href="mailto:legal@voispend.com" className="text-brand">legal@voispend.com</a></p>
          </div>
        </div>
      </main>
    </>
  );
}
