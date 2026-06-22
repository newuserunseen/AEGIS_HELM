import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import { Lock, Scale, Leaf, Handshake } from "lucide-react";

export const Route = createFileRoute("/ethics")({
  component: EthicsPage,
  head: () => ({ meta: [
    { title: "Ethics — AEGIS HELM" },
    { name: "description", content: "Privacy, fairness, sustainability, and consent. How AEGIS HELM deploys responsibly." },
  ]}),
});

const blocks = [
  { icon: Lock, title: "Privacy & Data Sovereignty", items: ["AES-256 at rest + TLS 1.3 in transit. GPS shared only with consented emergency services.","Biometrics processed on-device — cloud upload only on crash event, never continuously.","DPDP Act 2023 compliant. Right-to-erasure built into app settings."] },
  { icon: Scale, title: "Algorithmic Fairness", items: ["Crash model trained across diverse rider demographics — weight, gender, terrain.","False-negative weighted heavier than false-positive — life preservation over convenience.","AI chatbot localised in Tamil, Hindi & English. Audited for cultural bias."] },
  { icon: Leaf, title: "Sustainability", items: ["72+ hr battery life via BLE low-power firmware — fewer charge cycles.","OTA firmware updates extend device lifespan without hardware replacement.","RoHS-compliant components. In-app e-waste recycling guidance."] },
  { icon: Handshake, title: "Consent & Anti-Surveillance", items: ["30-second cancellable countdown prevents involuntary alert dispatch.","Fleet-owner surveillance architecturally blocked. Rider is the sole data controller.","Open-source firmware enables independent security audits."] },
];

function EthicsPage() {
  return (
    <div className="min-h-screen">
      <SiteNav />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="font-mono text-xs uppercase tracking-widest text-primary">04 · Ethics</div>
        <h1 className="mt-3 max-w-3xl font-display text-5xl font-bold md:text-6xl">Responsible by design — <span className="text-gradient">not by afterthought.</span></h1>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {blocks.map(({ icon: Icon, title, items }) => (
            <div key={title} className="rounded-2xl border border-border bg-card/50 p-8">
              <Icon className="h-8 w-8 text-primary" />
              <h2 className="mt-4 font-display text-xl font-semibold">{title}</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {items.map((it) => <li key={it} className="flex gap-3"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"/>{it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
