import Image from "next/image";
import Link from "next/link";
import { SEO } from "../components/SEO";

export default function DownloadPage() {
  return (
    <>
      <SEO
        title="Download — VOISPEND"
        description="Open the VOISPEND Web App or download the mobile app. Screenshots and quick start guide inside."
        canonical="https://voispend.com/download"
      />
      <section className="py-16">
        <div className="container px-4">
          <h1 className="text-4xl font-bold mb-3 text-center">Get VOISPEND</h1>
          <p className="text-slate-600 text-center">Start tracking in seconds — web or iOS.</p>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded-xl shadow-md border">
              <h3 className="font-semibold">Open the Web App</h3>
              <p className="mt-2">
                <Link className="inline-flex px-4 py-2 rounded-lg bg-teal-600 text-white" href="https://app.voispend.com">
                  Open Web App
                </Link>
              </p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-md border">
              <h3 className="font-semibold">Download on iOS</h3>
              <p className="mt-2">
                <a className="inline-flex px-4 py-2 rounded-lg border" href="#">
                  App Store (coming soon)
                </a>
              </p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-md border">
              <h3 className="font-semibold">Need help?</h3>
              <p className="mt-2">
                <a className="inline-flex px-4 py-2 rounded-lg border" href="mailto:support@voispend.com">
                  Contact support
                </a>
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold mt-10 mb-4">Screenshots</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Image className="rounded-xl shadow-md border" src="/assets/shot-home.png" alt="Home screen" width={320} height={640} />
            <Image className="rounded-xl shadow-md border" src="/assets/shot-record.png" alt="Record screen" width={320} height={640} />
            <Image className="rounded-xl shadow-md border" src="/assets/shot-reports.png" alt="Reports screen" width={320} height={640} />
          </div>
        </div>
      </section>
    </>
  );
}
