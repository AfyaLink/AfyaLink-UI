import { useState } from "react";
import {
  Siren, MapPin, Navigation, Phone, Clock, CheckCircle2, Truck,
  AlertTriangle, User, Activity,
} from "lucide-react";
import { RoleHeader } from "@/components/RoleHeader";
import { Button } from "@/components/ui/button";

const dispatches = [
  { id: "DSP-2041", patient: "Male, ~35y", reason: "Road accident · suspected fracture", location: "Jinja Rd, near Lugogo", eta: "6 min", priority: "high" },
  { id: "DSP-2039", patient: "Female, 62y", reason: "Chest pain · history of HTN", location: "Ntinda, plot 14", eta: "12 min", priority: "high" },
  { id: "DSP-2037", patient: "Pregnant, 32 wks", reason: "Obstructed labour", location: "Wakiso HC III", eta: "18 min", priority: "critical" },
];

const recent = [
  { id: "DSP-2030", outcome: "Delivered to Mulago", time: "07:42" },
  { id: "DSP-2027", outcome: "Cancelled by caller", time: "06:15" },
  { id: "DSP-2025", outcome: "Delivered to Naguru", time: "05:01" },
];

export default function AmbulanceDashboard() {
  const [online, setOnline] = useState(true);
  return (
    <div className="min-h-screen bg-background pb-10">
      <RoleHeader title="Dispatch Console" name="Unit AMB-07" subtitle="Kampala Metro · Shift 06:00 – 18:00" />

      <main className="px-4 -mt-4 max-w-5xl mx-auto space-y-5">
        <div className="bg-card rounded-2xl border border-border p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${online ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"}`}>
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <div className="font-semibold">Unit AMB-07 · Toyota Hiace</div>
              <div className="text-xs text-muted-foreground">
                Status: <span className={online ? "text-success font-medium" : "text-muted-foreground"}>{online ? "Available" : "Off-duty"}</span> · GPS active
              </div>
            </div>
          </div>
          <Button variant={online ? "outline" : "default"} onClick={() => setOnline(!online)}>
            {online ? "Go Off-duty" : "Go Available"}
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-3">
          <div className="bg-card rounded-2xl p-4 border border-border">
            <Siren className="w-5 h-5 text-[hsl(var(--emergency))] mb-2" />
            <div className="text-2xl font-bold">3</div>
            <div className="text-xs text-muted-foreground">Active dispatches</div>
          </div>
          <div className="bg-card rounded-2xl p-4 border border-border">
            <CheckCircle2 className="w-5 h-5 text-success mb-2" />
            <div className="text-2xl font-bold">7</div>
            <div className="text-xs text-muted-foreground">Completed today</div>
          </div>
          <div className="bg-card rounded-2xl p-4 border border-border">
            <Clock className="w-5 h-5 text-info mb-2" />
            <div className="text-2xl font-bold">9.2 min</div>
            <div className="text-xs text-muted-foreground">Avg. response time</div>
          </div>
        </div>

        <section className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <h2 className="font-semibold flex items-center gap-2">
              <Siren className="w-4 h-4 text-[hsl(var(--emergency))]" /> Incoming Dispatches
            </h2>
            <span className="text-xs text-muted-foreground">Real-time</span>
          </div>
          <ul>
            {dispatches.map((d) => (
              <li key={d.id} className="p-4 border-b border-border last:border-0">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    d.priority === "critical" ? "bg-[hsl(var(--emergency))]/15 text-[hsl(var(--emergency))]" : "bg-accent/15 text-accent"
                  }`}>
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-muted-foreground">{d.id}</span>
                      <span className={`text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full ${
                        d.priority === "critical" ? "bg-[hsl(var(--emergency))]/15 text-[hsl(var(--emergency))]" : "bg-accent/15 text-accent"
                      }`}>{d.priority}</span>
                    </div>
                    <div className="font-medium mt-1">{d.reason}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <User className="w-3 h-3" /> {d.patient}
                    </div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {d.location} · ETA {d.eta}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mt-3">
                  <Button className="flex-1" size="sm">
                    <Navigation className="w-4 h-4 mr-1" /> Accept & Navigate
                  </Button>
                  <Button variant="outline" size="sm">
                    <Phone className="w-4 h-4" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-card rounded-2xl border border-border p-4">
          <h2 className="font-semibold mb-3 flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" /> Recent Runs
          </h2>
          <ul className="divide-y divide-border">
            {recent.map((r) => (
              <li key={r.id} className="py-2 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{r.id}</span>
                <span className="flex-1 mx-3 truncate">{r.outcome}</span>
                <span className="text-xs text-muted-foreground">{r.time}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
