import PhoneFrame from "./PhoneFrame";

const shots = [
  { src: "/assets/shot-home.png",    caption: "At-a-glance dashboard",    crop: "top"    as const },
  { src: "/assets/shot-record.png",  caption: "Record expenses by voice",  crop: "center" as const },
  { src: "/assets/shot-reports.png", caption: "Smart reports & insights",  crop: "center" as const },
];

export default function Screenshots() {
  return (
    <section id="screens" className="section">
      <div className="container">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold">Screenshots</h2>
        <p className="mt-2 text-center text-slate-600">A quick look at the moments that matter.</p>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {shots.map((s) => (
            <div key={s.src} className="rounded-2xl p-3 glass hover:translate-y-[-2px] transition">
              <PhoneFrame src={s.src} alt={s.caption} crop={s.crop} width={420} />
              <p className="mt-3 text-sm text-slate-600 text-center">{s.caption}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
