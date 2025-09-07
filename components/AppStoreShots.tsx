import Image from "next/image";

const slides = [
  "/assets/1.png",
  "/assets/2.png",
  "/assets/3.png",
  "/assets/4.png",
  "/assets/5.png",
  // If you later add more, just append here.
];

export default function AppStoreShots() {
  return (
    <section className="section bg-slate-50">
      <div className="container">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold">App Store Preview</h2>
        <p className="mt-2 text-center text-slate-600">Benefit-led slides that convert.</p>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {slides.map((src) => (
            <div key={src} className="rounded-2xl p-3 glass">
              <div className="relative rounded-xl overflow-hidden bg-white" style={{ height: 760 }}>
                <Image
                  src={src}
                  alt="App Store preview"
                  fill
                  sizes="(min-width:1024px) 360px, (min-width:640px) 50vw, 100vw"
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                  priority
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
