import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Activity, MapPin, Bot, ShieldCheck, Zap, Cpu, Radio, Cloud } from "lucide-react";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/helmet-hero.jpg";

export const Route = createFileRoute("/")({
  component: LandingPage,
  head: () => ({
    meta: [
      { title: "AEGIS HELM — Smart Crash Detection & Emergency Response" },
      { name: "description", content: "Autonomous on-device crash detection, 5km ambulance dispatch, predictive helmet health, and an AI safety concierge." },
    ],
  }),
});

const features = [
  { icon: Activity, label: "Crash Detection", value: "<200ms", note: "On-device FSM, >98% precision" },
  { icon: MapPin, label: "Dispatch Radius", value: "5 km", note: "Sub-3m GPS geofence query" },
  { icon: Bot, label: "AI Concierge", value: "RAG", note: "Tamil · Hindi · English" },
  { icon: ShieldCheck, label: "Helmet Health", value: "Live", note: "Cumulative G-force model" },
];

function LandingPage() {
  return (
    <div className="min-h-screen">
      <SiteNav />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <div className="flex flex-col justify-center">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-xs">
              <span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emergency opacity-75"></span><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emergency"></span></span>
              LIVE · Revver's Haven 2026
            </div>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              When the crash<br/>
              <span className="text-gradient">happens — the helmet</span><br/>
              calls for help.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              AEGIS HELM is a smart crash-detection platform: 200Hz inertial sensing on an ESP32, autonomous ambulance dispatch within a 5km geofence, and an AI safety concierge — under <span className="font-mono text-foreground">₹1,510 BOM</span>.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/auth">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary">
                  Launch Console <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/technology">
                <Button size="lg" variant="outline" className="border-border">Explore the stack</Button>
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <span>· 70% faster response</span>
              <span>· &lt;2% false alerts</span>
              <span>· 72h battery</span>
              <span>· DPDP-compliant</span>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-8 -z-10 rounded-full bg-primary/10 blur-3xl" />
            <img src={heroImg} alt="AEGIS smart helmet with red and cyan LED accents" width={1600} height={1200} className="rounded-2xl border border-border shadow-2xl"/>
            <div className="absolute -bottom-4 -left-4 rounded-xl border border-border bg-card/90 p-4 backdrop-blur-md font-mono text-xs">
              <div className="text-muted-foreground">TELEMETRY · ESP32</div>
              <div className="mt-1 text-foreground">6-DOF @ 200Hz · GPS LOCKED</div>
              <div className="text-signal">▲ Integrity 98%</div>
            </div>
            <div className="absolute -right-4 top-8 rounded-xl border border-emergency/40 bg-card/90 p-4 backdrop-blur-md font-mono text-xs glow-emergency">
              <div className="text-emergency">⚠ CRASH SIM</div>
              <div className="mt-1">5.4G · dispatch in 2.8s</div>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS STRIP */}
      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border/60 md:grid-cols-4">
          {features.map(({ icon: Icon, label, value, note }) => (
            <div key={label} className="bg-background/60 p-6">
              <Icon className="h-5 w-5 text-primary" />
              <div className="mt-4 font-mono text-xs uppercase text-muted-foreground">{label}</div>
              <div className="mt-1 font-display text-3xl font-bold">{value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* THREE-LAYER */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-widest text-primary">01 · Architecture</div>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">Three layers. One purpose.</h2>
          <p className="mt-4 text-muted-foreground">Edge classification, mobile dispatch, cloud coordination — engineered so help arrives before the silence does.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { icon: Cpu, tag: "EDGE", title: "On-device crash FSM", body: "ESP32 + 6-DOF IMU classifies real impact vs. road bumps in under 200ms. Works fully offline." },
            { icon: Radio, tag: "MOBILE", title: "BLE-paired companion app", body: "Cancellable 30s countdown, GPS broadcast to family, and AI concierge for bystander guidance." },
            { icon: Cloud, tag: "CLOUD", title: "5km geofence dispatch", body: "Cloud gateway queries nearest ambulances and pushes alerts to emergency contacts in <3s." },
          ].map(({ icon: Icon, tag, title, body }, i) => (
            <div key={title} className="group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-6 transition hover:border-primary/40">
              <div className="absolute right-4 top-4 font-mono text-xs text-muted-foreground">0{i + 1}</div>
              <Icon className="h-8 w-8 text-primary transition group-hover:scale-110" />
              <div className="mt-6 font-mono text-xs uppercase tracking-wider text-primary">{tag}</div>
              <h3 className="mt-2 font-display text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card to-background p-10 md:p-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-emergency/20 blur-3xl" />
          <div className="relative max-w-2xl">
            <Zap className="h-8 w-8 text-primary" />
            <h2 className="mt-4 font-display text-3xl font-bold md:text-5xl">Pair your helmet. Save 8 minutes.</h2>
            <p className="mt-4 text-muted-foreground">Create an account, register your AEGIS device, add emergency contacts — and let physics-grade telemetry do the rest.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/auth"><Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary">Create account <ArrowRight className="ml-2 h-4 w-4"/></Button></Link>
              <Link to="/features"><Button size="lg" variant="outline">See features</Button></Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
