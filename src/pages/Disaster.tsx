import { useState } from "react";
import { ChevronLeft, AlertTriangle, Camera, MapPin, Send, Flame, Waves, Mountain, Car } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "react-router-dom";
import { BottomNavigation } from "@/components/BottomNavigation";

const types = [
  { id: "flood", icon: Waves, label: "Flood" },
  { id: "fire", icon: Flame, label: "Fire" },
  { id: "landslide", icon: Mountain, label: "Landslide" },
  { id: "accident", icon: Car, label: "Road Accident" },
];

const alerts = [
  { type: "Flood", area: "Bwaise", time: "2h ago", severity: "high" },
  { type: "Road Accident", area: "Jinja Rd", time: "5h ago", severity: "med" },
];

export default function Disaster() {
  const [type, setType] = useState("flood");
  return (
    <div className="min-h-screen bg-background pb-28">
      <header className="bg-[hsl(var(--emergency))] text-white px-4 pt-12 pb-6">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <Link to="/home"><ChevronLeft className="w-6 h-6" /></Link>
          <div>
            <h1 className="text-xl font-bold">Disaster Response</h1>
            <p className="text-sm text-white/80">Report disasters & request rescue</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-5 space-y-5">
        <div className="bg-card rounded-2xl p-5 border border-border space-y-4">
          <h2 className="font-semibold">Report an incident</h2>
          <div className="grid grid-cols-4 gap-2">
            {types.map((t) => (
              <button key={t.id} onClick={() => setType(t.id)}
                className={`flex flex-col items-center gap-1 p-3 rounded-xl border ${type === t.id ? "border-primary bg-primary/5" : "border-border"}`}>
                <t.icon className={`w-6 h-6 ${type === t.id ? "text-primary" : "text-muted-foreground"}`} />
                <span className="text-xs font-medium">{t.label}</span>
              </button>
            ))}
          </div>
          <div className="space-y-2">
            <Label htmlFor="loc">Location</Label>
            <div className="flex gap-2">
              <Input id="loc" placeholder="e.g. Bwaise, Kampala" className="h-11" />
              <Button variant="outline" size="icon" className="h-11 w-11"><MapPin className="w-4 h-4" /></Button>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="desc">Description</Label>
            <Textarea id="desc" placeholder="Describe the situation, people affected..." rows={3} />
          </div>
          <Button variant="outline" className="w-full gap-2"><Camera className="w-4 h-4" /> Attach photo</Button>
          <Button className="w-full h-11 gap-2 bg-[hsl(var(--emergency))] hover:bg-[hsl(var(--emergency))]/90"><Send className="w-4 h-4" /> Send report & request rescue</Button>
        </div>

        <div>
          <h2 className="font-semibold mb-3">Community alerts nearby</h2>
          <div className="space-y-2">
            {alerts.map((a, i) => (
              <div key={i} className="bg-card rounded-xl p-4 border border-border flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${a.severity === "high" ? "bg-[hsl(var(--emergency))]/10 text-[hsl(var(--emergency))]" : "bg-accent/10 text-accent"}`}>
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">{a.type}</div>
                  <div className="text-xs text-muted-foreground">{a.area} · {a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <BottomNavigation activeTab="home" />
    </div>
  );
}
