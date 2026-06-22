import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter } from "@/components/site-nav";

export const Route = createFileRoute("/technology")({
  component: TechPage,
  head: () => ({ meta: [
    { title: "Technology — AEGIS HELM" },
    { name: "description", content: "Hardware and software stack powering AEGIS HELM: ESP32, NEO-6M GPS, TFLite, MQTT, React Native, RAG." },
  ]}),
});

const hardware = [
  ["ESP32", "240MHz · Wi-Fi + BLE 5.0"],
  ["NEO-6M GPS", "Sub-3m positional accuracy"],
  ["TP4056", "Li-Ion charge management"],
  ["MAX-30102", "Pulse & SpO₂ biometric sensor"],
  ["0.96\" OLED", "Buzzer + vibration feedback"],
];
const software = [
  ["React Native", "Cross-platform companion app"],
  ["MQTT", "Low-overhead IoT event streaming"],
  ["Firebase / AWS IoT", "Cloud gateway & geofencing"],
  ["TFLite", "On-device crash classifier"],
  ["LLM + RAG", "Multilingual safety concierge"],
];
const phases = [
  ["P1 · Wks 1–4", "Hardware & Sensor Validation", "Assemble ESP32 circuit, validate 200Hz sensor output, BLE advertising, GPS fix."],
  ["P2 · Wks 5–8", "Firmware & Crash Classifier", "Train TFLite model on labelled 6-DOF datasets. Deploy to ESP32 with configurable FSM."],
  ["P3 · Wks 9–14", "Mobile App", "BLE pairing, helmet dashboard, dispatch engine with 5km geofence and push notifications."],
  ["P4 · Wks 15–20", "AI & Field Testing", "RAG chatbot, controlled crash simulations, latency & false-positive measurement."],
];

function TechPage() {
  return (
    <div className="min-h-screen">
      <SiteNav />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="font-mono text-xs uppercase tracking-widest text-primary">03 · Stack</div>
        <h1 className="mt-3 font-display text-5xl font-bold md:text-6xl">Embedded systems<br/><span className="text-gradient">meet edge AI.</span></h1>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card/50 p-8">
            <div className="font-mono text-xs uppercase text-primary">⚙ Hardware</div>
            <ul className="mt-6 divide-y divide-border/60">
              {hardware.map(([n, d]) => (
                <li key={n} className="grid grid-cols-2 py-3 text-sm">
                  <span className="font-mono font-semibold">{n}</span>
                  <span className="text-muted-foreground">{d}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-card/50 p-8">
            <div className="font-mono text-xs uppercase text-primary">💻 Software</div>
            <ul className="mt-6 divide-y divide-border/60">
              {software.map(([n, d]) => (
                <li key={n} className="grid grid-cols-2 py-3 text-sm">
                  <span className="font-mono font-semibold">{n}</span>
                  <span className="text-muted-foreground">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h2 className="mt-20 font-display text-3xl font-bold">Implementation roadmap</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {phases.map(([tag, title, body]) => (
            <div key={tag} className="rounded-xl border border-border bg-card/40 p-6">
              <div className="font-mono text-xs text-primary">{tag}</div>
              <div className="mt-2 font-display text-lg font-semibold">{title}</div>
              <p className="mt-2 text-sm text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {[["70% faster","Emergency response: 14 min → <4 min"],["<2% false alerts","Crash classifier precision"],["₹1,510","Total BOM — life-critical tech under $18"]].map(([v,b]) => (
            <div key={v} className="rounded-2xl border border-primary/30 bg-card/60 p-8 text-center glow-primary">
              <div className="font-display text-4xl font-bold text-gradient">{v}</div>
              <div className="mt-2 text-sm text-muted-foreground">{b}</div>
            </div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
