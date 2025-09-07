import fs from "node:fs";
const must = [
  "public/assets/logo.png",
  "public/assets/og-voispend.png",
  "public/assets/hero-dashboard.png",
  "public/assets/shot-home.png",
  "public/assets/shot-record.png",
  "public/assets/shot-reports.png"
];
const missing = must.filter((p) => !fs.existsSync(p));
if (missing.length) {
  console.error("❌ Missing asset(s):\n" + missing.map((m) => " - " + m).join("\n"));
  process.exit(1);
}
console.log("✅ All assets present.");
