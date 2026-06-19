import { ChevronLeft, Pill, Syringe, Calendar, Bell, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Link } from "react-router-dom";
import { BottomNavigation } from "@/components/BottomNavigation";

const meds = [
  { name: "Metformin 500mg", time: "8:00 AM · 2:00 PM · 8:00 PM", condition: "Diabetes" },
  { name: "Amlodipine 5mg", time: "9:00 AM", condition: "Hypertension" },
  { name: "ARV (Atripla)", time: "9:00 PM", condition: "HIV" },
];

const vaccines = [
  { name: "Measles booster", due: "In 2 weeks", child: "Brian (4y)" },
  { name: "Tetanus", due: "In 1 month", child: "Self" },
];

export default function Reminders() {
  return (
    <div className="min-h-screen bg-background pb-28">
      <header className="bg-accent text-accent-foreground px-4 pt-12 pb-6">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <Link to="/home"><ChevronLeft className="w-6 h-6" /></Link>
          <div>
            <h1 className="text-xl font-bold">Chronic Care Reminders</h1>
            <p className="text-sm text-accent-foreground/80">Medication, vaccines & follow-ups</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-5 space-y-5">
        <div className="bg-card rounded-2xl p-4 border border-border flex items-center gap-3">
          <Bell className="w-5 h-5 text-primary" />
          <div className="flex-1">
            <div className="font-medium">Reminder channels</div>
            <div className="text-xs text-muted-foreground">App alerts, SMS & voice calls</div>
          </div>
          <Switch defaultChecked />
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">Medications</h2>
            <Button size="sm" variant="ghost" className="gap-1"><Plus className="w-4 h-4" /> Add</Button>
          </div>
          <div className="space-y-2">
            {meds.map((m) => (
              <div key={m.name} className="bg-card rounded-xl p-4 border border-border flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center"><Pill className="w-5 h-5 text-accent" /></div>
                <div className="flex-1">
                  <div className="font-medium">{m.name}</div>
                  <div className="text-xs text-muted-foreground">{m.time}</div>
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-muted text-foreground">{m.condition}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-semibold mb-3">Vaccinations</h2>
          <div className="space-y-2">
            {vaccines.map((v) => (
              <div key={v.name} className="bg-card rounded-xl p-4 border border-border flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center"><Syringe className="w-5 h-5 text-success" /></div>
                <div className="flex-1">
                  <div className="font-medium">{v.name}</div>
                  <div className="text-xs text-muted-foreground">{v.child} · {v.due}</div>
                </div>
                <Calendar className="w-4 h-4 text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-muted/40 rounded-xl p-4 text-sm">
          <strong>Supported conditions:</strong>
          <p className="text-muted-foreground">HIV/AIDS, Diabetes, Hypertension, Tuberculosis, Asthma and more.</p>
        </div>
      </main>

      <BottomNavigation activeTab="home" />
    </div>
  );
}
