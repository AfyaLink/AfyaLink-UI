import { useState } from "react";
import { ChevronLeft, Activity, AlertTriangle, MapPin, TrendingUp, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "react-router-dom";
import { BottomNavigation } from "@/components/BottomNavigation";

const outbreaks = [
  { disease: "Cholera", area: "Kisenyi, Kampala", cases: 23, trend: "+12 today", severity: "high" },
  { disease: "Malaria", area: "Gulu District", cases: 87, trend: "+30 this week", severity: "med" },
  { disease: "Measles", area: "Mbarara", cases: 14, trend: "+4 today", severity: "med" },
];

const diseases = ["Cholera", "Ebola", "Mpox", "COVID-19", "Malaria", "Measles", "Other"];

export default function Surveillance() {
  const [disease, setDisease] = useState("Cholera");
  return (
    <div className="min-h-screen bg-background pb-28">
      <header className="bg-secondary text-secondary-foreground px-4 pt-12 pb-6">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <Link to="/home"><ChevronLeft className="w-6 h-6" /></Link>
          <div>
            <h1 className="text-xl font-bold">Disease Surveillance</h1>
            <p className="text-sm text-secondary-foreground/80">Report & monitor outbreaks</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-5 space-y-5">
        {/* Heat map placeholder */}
        <div className="h-48 rounded-2xl bg-gradient-to-br from-[hsl(var(--emergency))]/20 to-accent/20 border border-border flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <Activity className="w-10 h-10 mx-auto mb-2 text-[hsl(var(--emergency))]" />
            <p className="text-sm">Outbreak heat-map · Uganda</p>
          </div>
        </div>

        {/* Active outbreaks */}
        <div>
          <h2 className="font-semibold mb-3">Active outbreaks</h2>
          <div className="space-y-2">
            {outbreaks.map((o) => (
              <div key={o.disease + o.area} className="bg-card rounded-xl p-4 border border-border flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${o.severity === "high" ? "bg-[hsl(var(--emergency))]/10 text-[hsl(var(--emergency))]" : "bg-accent/10 text-accent"}`}>
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">{o.disease}</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" /> {o.area}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">{o.cases}</div>
                  <div className="text-xs text-success flex items-center gap-1"><TrendingUp className="w-3 h-3" /> {o.trend}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Report form */}
        <div className="bg-card rounded-2xl p-5 border border-border space-y-4">
          <h2 className="font-semibold">Report symptoms in your community</h2>
          <div className="space-y-2">
            <Label>Suspected disease</Label>
            <div className="flex flex-wrap gap-2">
              {diseases.map((d) => (
                <button key={d} type="button" onClick={() => setDisease(d)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border ${disease === d ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-foreground"}`}>
                  {d}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="loc">Location / Village</Label>
            <Input id="loc" placeholder="e.g. Kisenyi II, Kampala" className="h-11" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cases">Number of suspected cases</Label>
            <Input id="cases" type="number" placeholder="e.g. 3" className="h-11" />
          </div>
          <Button className="w-full h-11 gap-2"><Send className="w-4 h-4" /> Submit report</Button>
          <p className="text-xs text-muted-foreground">Reports are sent to your District Health Office and the Ministry of Health.</p>
        </div>
      </main>

      <BottomNavigation activeTab="home" />
    </div>
  );
}
