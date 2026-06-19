import { ChevronLeft, Phone, Stethoscope, Brain, Siren, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BottomNavigation } from "@/components/BottomNavigation";

const lines = [
  { icon: Siren, label: "Emergency & Ambulance", number: "911", color: "bg-[hsl(var(--emergency))]/10 text-[hsl(var(--emergency))]" },
  { icon: Stethoscope, label: "Medical Consultation", number: "0800-100-100", color: "bg-primary/10 text-primary" },
  { icon: Brain, label: "Mental Health Support", number: "0800-200-300", color: "bg-success/10 text-success" },
  { icon: AlertTriangle, label: "Disaster & Disease Reporting", number: "0800-300-400", color: "bg-accent/10 text-accent" },
];

export default function CallCentre() {
  return (
    <div className="min-h-screen bg-background pb-28">
      <header className="bg-info text-info-foreground px-4 pt-12 pb-6">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <Link to="/home"><ChevronLeft className="w-6 h-6" /></Link>
          <div>
            <h1 className="text-xl font-bold">Toll-Free Call Centre</h1>
            <p className="text-sm text-info-foreground/80">24/7 support · Free across MTN & Airtel</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-5 space-y-3">
        {lines.map((l) => (
          <div key={l.label} className="bg-card rounded-2xl p-4 border border-border flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${l.color}`}>
              <l.icon className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <div className="font-medium">{l.label}</div>
              <div className="text-lg font-bold tracking-wide">{l.number}</div>
            </div>
            <Button size="sm" className="gap-1"><Phone className="w-4 h-4" /> Call</Button>
          </div>
        ))}

        <div className="bg-muted/40 rounded-xl p-4 text-sm text-muted-foreground mt-4">
          All calls are toll-free on MTN and Airtel and route to the nearest hospital or response team.
        </div>
      </main>

      <BottomNavigation activeTab="home" />
    </div>
  );
}
