import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteNav } from "@/components/site-nav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Plus, Trash2, ShieldAlert, Activity, Battery, Radio, MapPin } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/dashboard")({
  component: Dashboard,
  head: () => ({ meta: [{ title: "Console — AEGIS HELM" }] }),
});

type Helmet = { id: string; name: string; serial_number: string; model: string; integrity_score: number; battery_level: number; status: string; last_seen: string; };
type Contact = { id: string; name: string; phone: string; relationship: string | null; };
type Crash = { id: string; severity: string; g_force: number | null; status: string; occurred_at: string; latitude: number | null; longitude: number | null; helmet_id: string | null; };

function Dashboard() {
  const { user } = useAuth();
  const [helmets, setHelmets] = useState<Helmet[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [crashes, setCrashes] = useState<Crash[]>([]);
  const [open, setOpen] = useState<"helmet" | "contact" | null>(null);

  async function refresh() {
    const [h, c, e] = await Promise.all([
      supabase.from("helmets").select("*").order("created_at", { ascending: false }),
      supabase.from("emergency_contacts").select("*").order("created_at", { ascending: false }),
      supabase.from("crash_events").select("*").order("occurred_at", { ascending: false }).limit(10),
    ]);
    if (h.data) setHelmets(h.data as Helmet[]);
    if (c.data) setContacts(c.data as Contact[]);
    if (e.data) setCrashes(e.data as Crash[]);
  }
  useEffect(() => { refresh(); }, []);

  async function addHelmet(form: FormData) {
    const { error } = await supabase.from("helmets").insert({
      user_id: user!.id,
      name: String(form.get("name")),
      serial_number: String(form.get("serial")),
      model: String(form.get("model") || "AEGIS-H1"),
    });
    if (error) toast.error(error.message); else { toast.success("Helmet paired."); setOpen(null); refresh(); }
  }
  async function addContact(form: FormData) {
    const { error } = await supabase.from("emergency_contacts").insert({
      user_id: user!.id,
      name: String(form.get("name")),
      phone: String(form.get("phone")),
      relationship: String(form.get("relationship") || ""),
    });
    if (error) toast.error(error.message); else { toast.success("Contact added."); setOpen(null); refresh(); }
  }
  async function delHelmet(id: string) { await supabase.from("helmets").delete().eq("id", id); refresh(); }
  async function delContact(id: string) { await supabase.from("emergency_contacts").delete().eq("id", id); refresh(); }

  async function simulateCrash(helmet: Helmet) {
    const g = +(3 + Math.random() * 5).toFixed(2);
    const sev = g > 6 ? "severe" : g > 4 ? "moderate" : "minor";
    const { error } = await supabase.from("crash_events").insert({
      user_id: user!.id, helmet_id: helmet.id, severity: sev, g_force: g,
      latitude: 13.0827 + (Math.random() - 0.5) * 0.05, longitude: 80.2707 + (Math.random() - 0.5) * 0.05,
      status: "pending", notes: `Simulated impact event on ${helmet.name}`,
    });
    if (error) toast.error(error.message);
    else { toast.error(`⚠ Crash simulated · ${g}G · dispatch in 2.8s`, { duration: 4000 }); refresh(); }
  }
  async function resolveCrash(id: string) {
    await supabase.from("crash_events").update({ status: "resolved", resolved_at: new Date().toISOString() }).eq("id", id);
    refresh();
  }

  const activeCrashes = crashes.filter(c => c.status === "pending").length;

  return (
    <div className="min-h-screen">
      <SiteNav />
      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-primary">CONSOLE</div>
            <h1 className="mt-1 font-display text-4xl font-bold">Rider Telemetry</h1>
            <p className="mt-1 text-sm text-muted-foreground">Welcome back · {user?.email}</p>
          </div>
          {activeCrashes > 0 && (
            <div className="relative flex items-center gap-3 rounded-xl border border-emergency/40 bg-emergency/10 px-4 py-3 glow-emergency">
              <ShieldAlert className="h-5 w-5 text-emergency" />
              <div className="font-mono text-sm">
                <div className="text-emergency">⚠ {activeCrashes} ACTIVE EVENT{activeCrashes > 1 ? "S" : ""}</div>
                <div className="text-xs text-muted-foreground">Dispatch in progress</div>
              </div>
            </div>
          )}
        </div>

        {/* STATS */}
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {[
            { icon: Radio, label: "Devices", value: helmets.length, color: "text-primary" },
            { icon: Activity, label: "Events (30d)", value: crashes.length, color: "text-signal" },
            { icon: ShieldAlert, label: "Active alerts", value: activeCrashes, color: activeCrashes ? "text-emergency" : "text-muted-foreground" },
            { icon: MapPin, label: "Contacts", value: contacts.length, color: "text-primary" },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="rounded-xl border border-border bg-card/60 p-5">
              <Icon className={`h-5 w-5 ${color}`} />
              <div className="mt-3 font-mono text-xs uppercase text-muted-foreground">{label}</div>
              <div className="font-display text-3xl font-bold">{value}</div>
            </div>
          ))}
        </div>

        {/* HELMETS */}
        <section className="mt-12">
          <div className="flex items-end justify-between">
            <div>
              <div className="font-mono text-xs uppercase text-primary">01 · Devices</div>
              <h2 className="mt-1 font-display text-2xl font-bold">Paired helmets</h2>
            </div>
            <Dialog open={open === "helmet"} onOpenChange={(o) => setOpen(o ? "helmet" : null)}>
              <DialogTrigger asChild><Button size="sm"><Plus className="mr-2 h-4 w-4"/>Pair helmet</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>Pair a new AEGIS device</DialogTitle></DialogHeader>
                <form action={addHelmet} className="space-y-4">
                  <div className="space-y-2"><Label>Nickname</Label><Input name="name" required placeholder="Daily commuter" /></div>
                  <div className="space-y-2"><Label>Serial number</Label><Input name="serial" required placeholder="AGH-XXXX-XXXX" /></div>
                  <div className="space-y-2"><Label>Model</Label><Input name="model" defaultValue="AEGIS-H1" /></div>
                  <DialogFooter><Button type="submit">Pair device</Button></DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
          {helmets.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-border bg-card/30 p-12 text-center text-muted-foreground">
              No helmets paired yet. Pair your first AEGIS device to start receiving telemetry.
            </div>
          ) : (
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {helmets.map(h => (
                <div key={h.id} className="rounded-2xl border border-border bg-card/60 p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-display text-lg font-semibold">{h.name}</div>
                      <div className="font-mono text-xs text-muted-foreground">{h.serial_number}</div>
                    </div>
                    <Badge variant={h.status === "online" ? "default" : "secondary"} className="bg-signal/20 text-signal">{h.status}</Badge>
                  </div>
                  <div className="mt-5 space-y-3">
                    <Metric label="Integrity" value={h.integrity_score} unit="%" />
                    <Metric label="Battery" value={h.battery_level} unit="%" icon={Battery} />
                  </div>
                  <div className="mt-5 flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 border-emergency/40 text-emergency hover:bg-emergency/10" onClick={() => simulateCrash(h)}>Simulate crash</Button>
                    <Button size="icon" variant="ghost" onClick={() => delHelmet(h.id)}><Trash2 className="h-4 w-4"/></Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* CRASH EVENTS */}
        <section className="mt-12">
          <div className="font-mono text-xs uppercase text-primary">02 · Events</div>
          <h2 className="mt-1 font-display text-2xl font-bold">Recent crash events</h2>
          <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card/40">
            {crashes.length === 0 ? (
              <div className="p-12 text-center text-sm text-muted-foreground">No crash events recorded.</div>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-background/40 font-mono text-xs uppercase text-muted-foreground">
                  <tr><th className="px-4 py-3 text-left">Time</th><th className="px-4 py-3 text-left">Severity</th><th className="px-4 py-3 text-left">G-Force</th><th className="px-4 py-3 text-left">Location</th><th className="px-4 py-3 text-left">Status</th><th></th></tr>
                </thead>
                <tbody>
                  {crashes.map(c => (
                    <tr key={c.id} className="border-t border-border/60">
                      <td className="px-4 py-3 font-mono text-xs">{new Date(c.occurred_at).toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <Badge className={c.severity === "severe" ? "bg-emergency text-emergency-foreground" : c.severity === "moderate" ? "bg-yellow-500/80" : "bg-secondary"}>{c.severity}</Badge>
                      </td>
                      <td className="px-4 py-3 font-mono">{c.g_force ?? "—"}G</td>
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{c.latitude?.toFixed(4)}, {c.longitude?.toFixed(4)}</td>
                      <td className="px-4 py-3"><Badge variant={c.status === "pending" ? "destructive" : "secondary"}>{c.status}</Badge></td>
                      <td className="px-4 py-3 text-right">{c.status === "pending" && <Button size="sm" variant="outline" onClick={() => resolveCrash(c.id)}>Resolve</Button>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>

        {/* CONTACTS */}
        <section className="mt-12 pb-16">
          <div className="flex items-end justify-between">
            <div>
              <div className="font-mono text-xs uppercase text-primary">03 · Contacts</div>
              <h2 className="mt-1 font-display text-2xl font-bold">Emergency contacts</h2>
            </div>
            <Dialog open={open === "contact"} onOpenChange={(o) => setOpen(o ? "contact" : null)}>
              <DialogTrigger asChild><Button size="sm" variant="outline"><Plus className="mr-2 h-4 w-4"/>Add contact</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>New emergency contact</DialogTitle></DialogHeader>
                <form action={addContact} className="space-y-4">
                  <div className="space-y-2"><Label>Name</Label><Input name="name" required /></div>
                  <div className="space-y-2"><Label>Phone</Label><Input name="phone" required placeholder="+91..." /></div>
                  <div className="space-y-2"><Label>Relationship</Label><Input name="relationship" placeholder="Spouse, parent, friend" /></div>
                  <DialogFooter><Button type="submit">Add contact</Button></DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {contacts.length === 0 ? (
              <div className="col-span-full rounded-2xl border border-dashed border-border bg-card/30 p-10 text-center text-muted-foreground">No emergency contacts yet.</div>
            ) : contacts.map(c => (
              <div key={c.id} className="flex items-center justify-between rounded-xl border border-border bg-card/60 p-4">
                <div>
                  <div className="font-semibold">{c.name}</div>
                  <div className="font-mono text-xs text-muted-foreground">{c.phone}{c.relationship ? ` · ${c.relationship}` : ""}</div>
                </div>
                <Button size="icon" variant="ghost" onClick={() => delContact(c.id)}><Trash2 className="h-4 w-4"/></Button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function Metric({ label, value, unit, icon: Icon }: { label: string; value: number; unit: string; icon?: React.ComponentType<{ className?: string }> }) {
  const color = value > 70 ? "bg-signal" : value > 30 ? "bg-yellow-500" : "bg-emergency";
  return (
    <div>
      <div className="mb-1 flex justify-between font-mono text-xs">
        <span className="text-muted-foreground">{Icon && <Icon className="mr-1 inline h-3 w-3"/>}{label}</span>
        <span>{value}{unit}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-secondary"><div className={`h-full ${color} transition-all`} style={{ width: `${value}%` }}/></div>
    </div>
  );
}
