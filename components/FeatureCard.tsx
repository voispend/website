import type { ReactNode } from "react";

export default function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="glass rounded-2xl p-5 hover:translate-y-[-2px] transition">
      <div className="text-2xl">{icon}</div>
      <h3 className="mt-3 font-semibold">{title}</h3>
      <p className="text-slate-600 mt-1">{desc}</p>
    </div>
  );
}
