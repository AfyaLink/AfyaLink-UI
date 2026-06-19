import { ChevronLeft, Calendar, Clock, Stethoscope, Plus, MapPin, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BottomNavigation } from "@/components/BottomNavigation";

const upcoming = [
  { doctor: "Dr. Sarah Nakamya", specialty: "General Practitioner", date: "Today", time: "2:30 PM", type: "Video", facility: "AfyaLink Online" },
  { doctor: "Dr. James Okello", specialty: "Pediatrician", date: "Tomorrow", time: "10:00 AM", type: "In-Person", facility: "Mulago Hospital" },
];

const specialists = [
  { name: "Cardiology", count: 14 },
  { name: "Pediatrics", count: 22 },
  { name: "Maternal Care", count: 18 },
  { name: "Mental Health", count: 9 },
  { name: "Surgery", count: 11 },
  { name: "Dermatology", count: 6 },
];

export default function Appointments() {
  return (
    <div className="min-h-screen bg-background pb-28">
      <header className="bg-primary text-primary-foreground px-4 pt-12 pb-6">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <Link to="/home"><ChevronLeft className="w-6 h-6" /></Link>
          <div>
            <h1 className="text-xl font-bold">Smart Appointments</h1>
            <p className="text-sm text-primary-foreground/80">Book, refer & track visits</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-5 space-y-5">
        <Button className="w-full h-12 gap-2"><Plus className="w-4 h-4" /> Book new appointment</Button>

        <div>
          <h2 className="font-semibold mb-3">Upcoming</h2>
          <div className="space-y-2">
            {upcoming.map((a) => (
              <div key={a.doctor} className="bg-card rounded-xl p-4 border border-border">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"><Stethoscope className="w-5 h-5 text-primary" /></div>
                  <div className="flex-1">
                    <div className="font-medium">{a.doctor}</div>
                    <div className="text-xs text-muted-foreground">{a.specialty}</div>
                  </div>
                  <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">{a.type}</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {a.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {a.time}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {a.facility}</span>
                </div>
                <div className="flex gap-2 mt-3">
                  <Button size="sm" variant="outline" className="flex-1 gap-1"><Video className="w-3 h-3" /> Join</Button>
                  <Button size="sm" variant="ghost" className="flex-1">Reschedule</Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-semibold mb-3">Specialists</h2>
          <div className="grid grid-cols-2 gap-3">
            {specialists.map((s) => (
              <div key={s.name} className="bg-card rounded-xl p-4 border border-border">
                <div className="font-medium">{s.name}</div>
                <div className="text-xs text-muted-foreground">{s.count} doctors available</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-info/10 rounded-xl p-4 border border-info/20 text-sm">
          <strong className="text-info">Referrals:</strong>
          <p className="text-muted-foreground">Health workers can issue digital referrals that auto-book a slot at the destination hospital.</p>
        </div>
      </main>

      <BottomNavigation activeTab="appointments" />
    </div>
  );
}
