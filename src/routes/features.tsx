import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import { Activity, MapPin, ShieldCheck, Bot } from "lucide-react";

export const Route = createFileRoute("/features")({
  component: FeaturesPage,
  head: () => ({ meta: [
    { title: "Features — AEGIS HELM" },
    { name: "description", content: "Autonomous crash detection, 5km ambulance dispatch, predictive helmet health, and a multilingual AI safety concierge." },
  ]}),
});

const items = [
  { icon: Activity, color: "text-emergency", tag: "AUTONOMOUS", title: "Crash Detection", body: "200Hz 6-DOF inertial sensing + on-device FSM classifier. Detects real crashes vs. road bumps with >98% precision. Zero cloud dependency — works offline." },
  { icon: MapPin, color: "text-primary", tag: "5KM DISPATCH", title: "Ambulance Dispatch", body: "NEO-6M GPS (sub-3m accuracy) pins crash location. Cloud gateway auto-queries nearest ambulances within a 5km geofence and broadcasts GPS to family — under 3 seconds." },
  { icon: ShieldCheck, color: "text-signal", tag: "PREDICTIVE", title: "Helmet Health", body: "Cumulative G-force logs feed a structural degradation model. Replaces guesswork with a real integrity score — alerting riders before invisible damage becomes dangerous." },
  { icon: Bot, color: "text-primary", tag: "AI CONCIERGE", title: "Safety Concierge", body: "RAG-powered LLM chatbot with knowledge of traffic law, first-aid, and system diagnostics. Pre-ride briefings, post-crash bystander guidance — in Tamil, Hindi & English." },
];

function FeaturesPage() {
  return (
    <div className="min-h-screen">
      <SiteNav />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-widest text-primary">02 · Key Features</div>
          <h1 className="mt-3 font-display text-5xl font-bold md:text-6xl">What it does.<br/><span className="text-gradient">What powers it.</span></h1>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {items.map(({ icon: Icon, color, tag, title, body }) => (
            <div key={title} className="rounded-2xl border border-border bg-card/50 p-8 transition hover:border-primary/50">
              <Icon className={`h-10 w-10 ${color}`} />
              <div className="mt-6 font-mono text-xs uppercase tracking-wider text-muted-foreground">{tag}</div>
              <h2 className="mt-2 font-display text-2xl font-semibold">{title}</h2>
              <p className="mt-3 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
