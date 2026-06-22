import { Link } from "@tanstack/react-router";
import { Shield, Menu } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

export function SiteNav() {
  const { user, signOut } = useAuth();
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2 font-display font-bold tracking-tight">
          <div className="relative grid h-8 w-8 place-items-center rounded-md bg-gradient-to-br from-primary to-primary/40 text-primary-foreground glow-primary">
            <Shield className="h-4 w-4" />
          </div>
          <span className="text-lg">AEGIS<span className="text-primary">·</span>HELM</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm md:flex">
          <Link to="/features" className="text-muted-foreground transition hover:text-foreground" activeProps={{ className: "text-foreground" }}>Features</Link>
          <Link to="/technology" className="text-muted-foreground transition hover:text-foreground" activeProps={{ className: "text-foreground" }}>Technology</Link>
          <Link to="/ethics" className="text-muted-foreground transition hover:text-foreground" activeProps={{ className: "text-foreground" }}>Ethics</Link>
          {user && <Link to="/dashboard" className="text-muted-foreground transition hover:text-foreground" activeProps={{ className: "text-foreground" }}>Dashboard</Link>}
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link to="/dashboard"><Button variant="ghost" size="sm" className="hidden md:inline-flex">Console</Button></Link>
              <Button size="sm" variant="outline" onClick={() => signOut()}>Sign out</Button>
            </>
          ) : (
            <>
              <Link to="/auth"><Button variant="ghost" size="sm">Sign in</Button></Link>
              <Link to="/auth"><Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary">Get access</Button></Link>
            </>
          )}
          <Button variant="ghost" size="icon" className="md:hidden"><Menu className="h-5 w-5" /></Button>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-background/60">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-display font-bold">
            <Shield className="h-4 w-4 text-primary" /> AEGIS·HELM
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Because the helmet that saves your life should also call for help.</p>
        </div>
        <div>
          <div className="text-xs font-mono uppercase text-muted-foreground">Product</div>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/features" className="hover:text-primary">Features</Link></li>
            <li><Link to="/technology" className="hover:text-primary">Technology</Link></li>
            <li><Link to="/ethics" className="hover:text-primary">Ethics</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs font-mono uppercase text-muted-foreground">Team</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Revver's Haven</li>
            <li>IoT · AI · Embedded</li>
          </ul>
        </div>
        <div>
          <div className="text-xs font-mono uppercase text-muted-foreground">Status</div>
          <div className="mt-3 flex items-center gap-2 text-sm">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75"></span><span className="relative inline-flex h-2 w-2 rounded-full bg-signal"></span></span>
            All systems operational
          </div>
        </div>
      </div>
      <div className="border-t border-border/40 py-6 text-center text-xs text-muted-foreground">
        © 2026 Revver's Haven · AEGIS HELM — Smart Crash Detection Platform
      </div>
    </footer>
  );
}
