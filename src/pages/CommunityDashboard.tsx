import {
  Users, AlertTriangle, Activity, Camera, MapPin, Megaphone,
  ChevronRight, ShieldAlert, Award,
} from "lucide-react";
import { RoleHeader } from "@/components/RoleHeader";
import { Link } from "react-router-dom";

const reports = [
  { type: "Cholera suspected", location: "Kisenyi Zone 3", time: "32 min ago", status: "Verifying" },
  { type: "Flooded road", location: "Bwaise – Northern bypass", time: "1 h ago", status: "Forwarded" },
  { type: "Measles cluster", location: "Kawempe primary school", time: "yesterday", status: "Confirmed" },
];

const actions = [
  { icon: Activity, title: "Report Disease", href: "/surveillance", color: "text-[hsl(var(--emergency))] bg-[hsl(var(--emergency))]/10" },
  { icon: AlertTriangle, title: "Report Disaster", href: "/disaster", color: "text-accent bg-accent/10" },
  { icon: Camera, title: "Submit Photo", href: "/disaster", color: "text-info bg-info/10" },
  { icon: Megaphone, title: "Share Alert", href: "/surveillance", color: "text-primary bg-primary/10" },
];

const alerts = [
  { title: "Cholera in Kisenyi", body: "Boil drinking water. Seek care if diarrhea + vomiting." },
  { title: "Heavy rains expected", body: "Avoid low-lying areas in Bwaise & Kalerwe through Sunday." },
];

export default function CommunityDashboard() {
  return (
    <div className="min-h-screen bg-background pb-10">
      <RoleHeader title="Community Reporter" name="Sarah N." subtitle="Kampala District · Kawempe Division" />

      <main className="px-4 -mt-4 max-w-5xl mx-auto space-y-5">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card rounded-2xl p-4 border border-border">
            <Activity className="w-5 h-5 text-primary mb-2" />
            <div className="text-2xl font-bold">24</div>
            <div className="text-xs text-muted-foreground">Reports submitted</div>
          </div>
          <div className="bg-card rounded-2xl p-4 border border-border">
            <ShieldAlert className="w-5 h-5 text-success mb-2" />
            <div className="text-2xl font-bold">18</div>
            <div className="text-xs text-muted-foreground">Verified by MoH</div>
          </div>
          <div className="bg-card rounded-2xl p-4 border border-border">
            <Award className="w-5 h-5 text-accent mb-2" />
            <div className="text-2xl font-bold">Gold</div>
            <div className="text-xs text-muted-foreground">Reporter rank</div>
          </div>
        </div>

        <section className="bg-card rounded-2xl border border-border p-4">
          <h2 className="font-semibold mb-3">Quick Report</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {actions.map((a) => (
              <Link key={a.title} to={a.href} className="p-4 rounded-xl border border-border hover:border-primary/40 hover:bg-muted/40 transition">
                <div className={`w-10 h-10 rounded-lg ${a.color} flex items-center justify-center mb-2`}>
                  <a.icon className="w-5 h-5" />
                </div>
                <div className="text-sm font-medium">{a.title}</div>
              </Link>
            ))}
          </div>
        </section>

        <div className="grid md:grid-cols-2 gap-5">
          <section className="bg-card rounded-2xl border border-border p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" /> My Recent Reports
              </h2>
            </div>
            <ul className="divide-y divide-border">
              {reports.map((r) => (
                <li key={r.type + r.time} className="py-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{r.type}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {r.location} · {r.time}
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-muted">
                    {r.status}
                  </span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-card rounded-2xl border border-border p-4">
            <h2 className="font-semibold mb-3 flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-[hsl(var(--emergency))]" /> Community Alerts
            </h2>
            <ul className="space-y-3">
              {alerts.map((a) => (
                <li key={a.title} className="rounded-xl bg-[hsl(var(--emergency))]/5 border border-[hsl(var(--emergency))]/20 p-3">
                  <div className="text-sm font-semibold text-[hsl(var(--emergency))]">{a.title}</div>
                  <p className="text-sm text-muted-foreground">{a.body}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
