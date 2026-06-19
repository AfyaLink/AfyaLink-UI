import { ChevronLeft, MapPin, Phone, Navigation, Clock, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BottomNavigation } from "@/components/BottomNavigation";

const nearby = [
  { id: "UAA 234X", driver: "Mukasa Joseph", eta: "7 min", distance: "1.2 km", status: "Dispatched to you" },
  { id: "UBB 119Y", driver: "Nansubuga R.", eta: "12 min", distance: "2.4 km", status: "Available" },
  { id: "UCC 502Z", driver: "Okello D.", eta: "18 min", distance: "3.8 km", status: "On call" },
];

export default function Ambulance() {
  return (
    <div className="min-h-screen bg-background pb-28">
      <header className="bg-primary text-primary-foreground px-4 pt-12 pb-6">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <Link to="/home"><ChevronLeft className="w-6 h-6" /></Link>
          <div>
            <h1 className="text-xl font-bold">Ambulance Tracking</h1>
            <p className="text-sm text-primary-foreground/80">Live GPS & ETA</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-5 space-y-5">
        {/* Map placeholder */}
        <div className="relative h-64 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/15 to-info/15 border border-border">
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
            <div className="text-center">
              <MapPin className="w-10 h-10 mx-auto mb-2 text-primary" />
              <p className="text-sm">Live ambulance map</p>
            </div>
          </div>
          <div className="absolute bottom-3 left-3 right-3 bg-card/95 backdrop-blur rounded-xl p-3 border border-border flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"><Truck className="w-5 h-5 text-primary" /></div>
            <div className="flex-1">
              <div className="font-medium text-sm">UAA 234X · arriving</div>
              <div className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" /> ETA 7 min · 1.2 km</div>
            </div>
            <Button size="sm" variant="outline" className="gap-1"><Phone className="w-4 h-4" /></Button>
          </div>
        </div>

        <div>
          <h2 className="font-semibold mb-3">Nearby ambulances</h2>
          <div className="space-y-2">
            {nearby.map((a) => (
              <div key={a.id} className="bg-card rounded-xl p-4 border border-border flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-info/10 flex items-center justify-center"><Truck className="w-5 h-5 text-info" /></div>
                <div className="flex-1">
                  <div className="font-medium">{a.id}</div>
                  <div className="text-xs text-muted-foreground">{a.driver} · {a.distance}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-primary">{a.eta}</div>
                  <div className="text-xs text-muted-foreground">{a.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Button className="w-full h-12 gap-2"><Navigation className="w-4 h-4" /> Request new ambulance</Button>
      </main>

      <BottomNavigation activeTab="sos" />
    </div>
  );
}
