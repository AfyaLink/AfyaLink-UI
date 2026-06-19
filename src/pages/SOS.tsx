import { useState } from "react";
import { Siren, MapPin, Phone, Hospital, Users, ChevronLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BottomNavigation } from "@/components/BottomNavigation";

export default function SOS() {
  const [stage, setStage] = useState<"idle" | "sent" | "matched">("idle");

  return (
    <div className="min-h-screen bg-background pb-28">
      <header className="bg-[hsl(var(--emergency))] text-white px-4 pt-12 pb-8">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <Link to="/home"><ChevronLeft className="w-6 h-6" /></Link>
          <div>
            <h1 className="text-xl font-bold">Emergency SOS</h1>
            <p className="text-sm text-white/80">Help is one tap away</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 -mt-4 space-y-5">
        <div className="bg-card rounded-2xl p-6 shadow-card border border-border text-center">
          <button
            onClick={() => { setStage("sent"); setTimeout(() => setStage("matched"), 1500); }}
            className="relative mx-auto w-44 h-44 rounded-full bg-[hsl(var(--emergency))] text-white flex items-center justify-center shadow-lg active:scale-95"
          >
            <span className="absolute inset-0 rounded-full animate-ping bg-[hsl(var(--emergency))]/40" />
            <div className="relative text-center">
              <Siren className="w-14 h-14 mx-auto mb-1" />
              <div className="font-bold">TAP FOR SOS</div>
            </div>
          </button>
          <p className="text-sm text-muted-foreground mt-4">Your GPS location and medical profile will be shared with the nearest ambulance and hospital.</p>
        </div>

        {stage !== "idle" && (
          <div className="space-y-3">
            <div className="bg-card rounded-xl p-4 border border-border flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-success" />
              <div className="flex-1">
                <div className="font-medium">SOS Sent</div>
                <div className="text-xs text-muted-foreground">Ticket #HG-2841 · GPS 0.3163° N, 32.5822° E</div>
              </div>
            </div>
            {stage === "matched" && (
              <>
                <div className="bg-card rounded-xl p-4 border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-info/10 flex items-center justify-center"><MapPin className="w-5 h-5 text-info" /></div>
                    <div className="flex-1">
                      <div className="font-medium">Ambulance UAA 234X dispatched</div>
                      <div className="text-xs text-muted-foreground">ETA 7 min · Driver: Mukasa Joseph</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Link to="/ambulance"><Button variant="outline" className="w-full">Track live</Button></Link>
                    <Button className="w-full gap-2"><Phone className="w-4 h-4" /> Call driver</Button>
                  </div>
                </div>
                <div className="bg-card rounded-xl p-4 border border-border flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"><Hospital className="w-5 h-5 text-primary" /></div>
                  <div className="flex-1">
                    <div className="font-medium">Mulago National Hospital notified</div>
                    <div className="text-xs text-muted-foreground">ER prepared · 4.2 km away</div>
                  </div>
                </div>
                <div className="bg-card rounded-xl p-4 border border-border flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center"><Users className="w-5 h-5 text-secondary" /></div>
                  <div className="flex-1">
                    <div className="font-medium">3 emergency contacts alerted</div>
                    <div className="text-xs text-muted-foreground">SMS sent with your location</div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        <div className="bg-muted/40 rounded-xl p-4 text-sm text-muted-foreground">
          <strong className="text-foreground">Tip:</strong> Add emergency contacts and medical conditions in your profile so responders have full context.
        </div>
      </main>

      <BottomNavigation activeTab="sos" />
    </div>
  );
}
