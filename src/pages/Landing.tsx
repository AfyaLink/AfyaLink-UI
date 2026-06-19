import {
  Siren, MapPin, Activity, Brain, Wallet, Phone, AlertTriangle,
  Stethoscope, Bell, ArrowRight, CheckCircle, Heart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const modules = [
  { icon: Siren, title: "Emergency SOS", desc: "One-tap ambulance dispatch with live GPS location sharing." },
  { icon: MapPin, title: "Ambulance Tracking", desc: "Live ambulance ETA, driver contact and traffic-optimized routing." },
  { icon: Activity, title: "Disease Surveillance", desc: "Community reporting, outbreak heat-maps and early warnings." },
  { icon: Stethoscope, title: "Smart Appointments", desc: "Book hospital visits, referrals and specialist consultations." },
  { icon: Bell, title: "Chronic Care Reminders", desc: "Medication, vaccination & follow-up alerts via app, SMS or voice." },
  { icon: Brain, title: "Mental Health Support", desc: "24/7 AI counseling, mood tracking & suicide-risk screening." },
  { icon: Wallet, title: "Health Wallet & Micro-Insurance", desc: "Save via Mobile Money for bills, ambulance & medicines." },
  { icon: Phone, title: "Toll-Free Call Centre", desc: "24/7 medical, mental health and disaster support line." },
  { icon: AlertTriangle, title: "Disaster Response", desc: "Report floods, fires, accidents with photos and live location." },
];

const stats = [
  { value: "50%", label: "Faster Emergency Response" },
  { value: "70%", label: "More Outbreak Reports" },
  { value: "24/7", label: "AI Mental Health Support" },
  { value: "9", label: "Integrated Modules" },
];

const impact = [
  "Reduce emergency response times by 50%",
  "Increase outbreak reporting by 70%",
  "Reduce missed clinic appointments by 60%",
  "Improve medication adherence by 40%",
  "Boost healthcare savings for low-income homes",
  "Early intervention for mental health crises",
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
              <Activity className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">AfyaLink</span>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/login"><Button variant="ghost">Sign in</Button></Link>
            <Link to="/register"><Button>Get Started</Button></Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="gradient-hero">
        <div className="max-w-6xl mx-auto px-4 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Siren className="w-4 h-4" /> One Tap for Emergency Care
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Emergency Care, Health Support & Disease Response — in one app
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            AfyaLink connects citizens, ambulances, hospitals, mental health services
            and government authorities through real-time GPS, AI support and emergency coordination.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/register"><Button size="lg" className="gap-2">Create free account <ArrowRight className="w-4 h-4" /></Button></Link>
            <Link to="/login"><Button size="lg" variant="outline">I already have an account</Button></Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-14">
            {stats.map((s) => (
              <div key={s.label} className="stat-card text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary">{s.value}</div>
                <div className="text-xs md:text-sm text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Nine modules. One platform.</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              An integrated digital health ecosystem built for Uganda's communities, hospitals and government.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {modules.map((m) => (
              <div key={m.title} className="service-card">
                <div className="service-icon gradient-primary">
                  <m.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{m.title}</h3>
                <p className="text-sm text-muted-foreground">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Impact by 2030</h2>
            <p className="text-muted-foreground mb-6">
              By unifying emergency response, surveillance, financing and mental health, we save lives
              and strengthen Uganda's health system.
            </p>
            <ul className="space-y-3">
              {impact.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success shrink-0 mt-0.5" />
                  <span className="text-foreground">{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-card rounded-3xl p-8 shadow-elevated border border-border">
            <div className="flex items-center gap-3 mb-6">
              <Heart className="w-6 h-6 text-secondary" />
              <h3 className="text-xl font-bold">Who it serves</h3>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {["Patients", "Community members", "Health workers", "Ambulance teams", "Counselors", "Ministry of Health"].map((u) => (
                <div key={u} className="p-3 rounded-xl bg-muted/50 text-foreground font-medium">{u}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-3xl p-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Be ready before an emergency happens</h2>
          <p className="text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join AfyaLink today and get instant access to ambulances, doctors,
            mental health support and your personal health wallet.
          </p>
          <Link to="/register">
            <Button size="lg" variant="secondary" className="gap-2">Get started — it's free <ArrowRight className="w-4 h-4" /></Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-border py-8 px-4 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} AfyaLink. Built for Uganda.
      </footer>
    </div>
  );
}
