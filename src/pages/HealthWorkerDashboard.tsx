import { useState } from "react";
import {
  Stethoscope, Users, Video, FileText, Calendar, ClipboardList,
  Activity, Pill, ChevronRight, Search, TrendingUp, AlertCircle,
} from "lucide-react";
import { RoleHeader } from "@/components/RoleHeader";
import { Link } from "react-router-dom";

const stats = [
  { label: "Today's Patients", value: "14", icon: Users, color: "text-primary bg-primary/10" },
  { label: "Pending Reviews", value: "6", icon: ClipboardList, color: "text-accent bg-accent/10" },
  { label: "Tele-consults", value: "3", icon: Video, color: "text-info bg-info/10" },
  { label: "Referrals", value: "2", icon: TrendingUp, color: "text-success bg-success/10" },
];

const queue = [
  { name: "Sarah Namuli", reason: "ANC visit · 28 weeks", time: "09:00", urgent: false },
  { name: "Joseph Okello", reason: "Hypertension follow-up", time: "09:20", urgent: false },
  { name: "Baby Aine", reason: "Fever · suspected malaria", time: "09:45", urgent: true },
  { name: "Mary Achieng", reason: "HIV refill", time: "10:10", urgent: false },
];

const tools = [
  { icon: Video, title: "Start Tele-consult", href: "#" },
  { icon: FileText, title: "Patient Records", href: "/records" },
  { icon: Pill, title: "E-Prescribe", href: "/pharmacy" },
  { icon: Activity, title: "Report Disease", href: "/surveillance" },
  { icon: Calendar, title: "Schedule", href: "/appointments" },
  { icon: AlertCircle, title: "Refer Patient", href: "#" },
];

export default function HealthWorkerDashboard() {
  const [q, setQ] = useState("");
  return (
    <div className="min-h-screen bg-background pb-10">
      <RoleHeader title="Clinical Dashboard" name="Dr. Mukasa" subtitle="Mulago Hospital · OPD Ward 4" />

      <main className="px-4 -mt-4 max-w-5xl mx-auto space-y-5">
        <div className="bg-card rounded-2xl p-3 shadow-card border border-border flex items-center gap-2">
          <Search className="w-4 h-4 text-muted-foreground ml-2" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search patient by name or NIN..."
            className="flex-1 bg-transparent focus:outline-none text-sm py-2"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="bg-card rounded-2xl p-4 border border-border">
              <div className={`w-9 h-9 rounded-lg ${s.color} flex items-center justify-center mb-3`}>
                <s.icon className="w-5 h-5" />
              </div>
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          <section className="md:col-span-2 bg-card rounded-2xl border border-border p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-primary" /> Patient Queue
              </h2>
              <span className="text-xs text-muted-foreground">{queue.length} waiting</span>
            </div>
            <ul className="divide-y divide-border">
              {queue.map((p) => (
                <li key={p.name} className="py-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-semibold text-sm">
                    {p.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{p.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{p.reason}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">{p.time}</div>
                    {p.urgent && (
                      <span className="inline-block text-[10px] font-semibold uppercase text-[hsl(var(--emergency))] bg-[hsl(var(--emergency))]/10 px-2 py-0.5 rounded-full">
                        Urgent
                      </span>
                    )}
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-card rounded-2xl border border-border p-4">
            <h2 className="font-semibold mb-3">Clinical Tools</h2>
            <div className="grid grid-cols-2 gap-2">
              {tools.map((t) => (
                <Link key={t.title} to={t.href} className="p-3 rounded-xl border border-border hover:border-primary/40 hover:bg-muted/40 transition">
                  <t.icon className="w-5 h-5 text-primary mb-2" />
                  <div className="text-xs font-medium leading-tight">{t.title}</div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <section className="bg-card rounded-2xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-[hsl(var(--emergency))]" />
            <h2 className="font-semibold">District Alerts</h2>
          </div>
          <div className="rounded-xl bg-[hsl(var(--emergency))]/5 border border-[hsl(var(--emergency))]/20 p-3 text-sm">
            <span className="font-semibold text-[hsl(var(--emergency))]">Cholera</span> · 18 new
            cases reported in Kisenyi parish in the last 24 hours. Activate WASH protocols.
          </div>
        </section>
      </main>
    </div>
  );
}
