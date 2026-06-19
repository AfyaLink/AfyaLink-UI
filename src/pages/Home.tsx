import { useState } from "react";
import {
  Siren, MapPin, Activity, Stethoscope, Bell, Brain, Wallet, Phone, AlertTriangle,
  Search, ChevronRight, Pill, Calendar, Heart, Shield, TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BottomNavigation } from "@/components/BottomNavigation";
import { Link, useNavigate } from "react-router-dom";

const modules = [
  { icon: Siren, title: "Emergency SOS", color: "bg-[hsl(var(--emergency))]/10 text-[hsl(var(--emergency))]", href: "/sos" },
  { icon: MapPin, title: "Ambulance", color: "bg-info/10 text-info", href: "/ambulance" },
  { icon: Activity, title: "Outbreaks", color: "bg-secondary/10 text-secondary", href: "/surveillance" },
  { icon: Stethoscope, title: "Appointments", color: "bg-primary/10 text-primary", href: "/appointments" },
  { icon: Bell, title: "Reminders", color: "bg-accent/10 text-accent", href: "/reminders" },
  { icon: Brain, title: "Mental Health", color: "bg-success/10 text-success", href: "/mental-health" },
  { icon: Wallet, title: "Health Wallet", color: "bg-primary/10 text-primary", href: "/wallet" },
  { icon: Phone, title: "Call Centre", color: "bg-info/10 text-info", href: "/call-centre" },
  { icon: AlertTriangle, title: "Disaster", color: "bg-[hsl(var(--emergency))]/10 text-[hsl(var(--emergency))]", href: "/disaster" },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("home");
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-28">
      <header className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-4 pt-12 pb-20 rounded-b-3xl">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-primary-foreground/70 text-sm">Welcome back</p>
              <h1 className="text-xl font-bold">Anita Nampeera</h1>
            </div>
            <div className="flex items-center gap-2">
              <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><Search className="w-5 h-5" /></button>
              <Link to="/profile"><button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><Shield className="w-5 h-5" /></button></Link>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input placeholder="Search hospitals, doctors, services..." className="w-full h-12 pl-12 pr-4 rounded-xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
        </div>
      </header>

      <main className="px-4 -mt-10 max-w-2xl mx-auto space-y-5">
        {/* SOS hero */}
        <button onClick={() => navigate("/sos")} className="w-full bg-[hsl(var(--emergency))] text-white rounded-2xl p-5 flex items-center gap-4 shadow-lg active:scale-95 transition-transform">
          <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center animate-pulse-soft">
            <Siren className="w-7 h-7" />
          </div>
          <div className="text-left flex-1">
            <div className="font-bold text-lg">Emergency SOS</div>
            <div className="text-sm text-white/90">Tap to dispatch the nearest ambulance</div>
          </div>
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Module grid */}
        <div className="bg-card rounded-2xl p-4 shadow-card border border-border">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">All Services</h2>
            <span className="text-xs text-muted-foreground">9 modules</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {modules.map((m) => (
              <Link key={m.title} to={m.href}>
                <div className="flex flex-col items-center text-center p-3 rounded-xl hover:bg-muted/50 transition-colors">
                  <div className={`w-12 h-12 rounded-xl ${m.color} flex items-center justify-center mb-2`}>
                    <m.icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-medium line-clamp-2">{m.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Outbreak alert */}
        <Link to="/surveillance" className="block">
          <div className="rounded-2xl p-4 border border-[hsl(var(--emergency))]/30 bg-[hsl(var(--emergency))]/5 flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-[hsl(var(--emergency))]/15 flex items-center justify-center shrink-0">
              <Activity className="w-5 h-5 text-[hsl(var(--emergency))]" />
            </div>
            <div className="flex-1">
              <div className="text-xs font-semibold text-[hsl(var(--emergency))] uppercase">Outbreak Alert</div>
              <div className="font-medium">Cholera cases rising in Kisenyi</div>
              <p className="text-sm text-muted-foreground">Tap to view heat-map and safety guidance.</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </Link>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-3">
          <Link to="/wallet" className="bg-card rounded-xl p-3 border border-border">
            <Wallet className="w-4 h-4 text-primary mb-2" />
            <div className="text-lg font-bold">UGX 45K</div>
            <div className="text-xs text-muted-foreground">Health Wallet</div>
          </Link>
          <Link to="/reminders" className="bg-card rounded-xl p-3 border border-border">
            <Pill className="w-4 h-4 text-accent mb-2" />
            <div className="text-lg font-bold">2:00 PM</div>
            <div className="text-xs text-muted-foreground">Next Dose</div>
          </Link>
          <Link to="/appointments" className="bg-card rounded-xl p-3 border border-border">
            <Calendar className="w-4 h-4 text-info mb-2" />
            <div className="text-lg font-bold">Tomorrow</div>
            <div className="text-xs text-muted-foreground">Appointment</div>
          </Link>
        </div>

        {/* Mental health quick access */}
        <Link to="/mental-health" className="block">
          <div className="rounded-2xl p-4 bg-gradient-to-r from-success/15 to-success/5 border border-success/20 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-success/20 flex items-center justify-center">
              <Brain className="w-6 h-6 text-success" />
            </div>
            <div className="flex-1">
              <div className="font-semibold">Need to talk?</div>
              <div className="text-sm text-muted-foreground">24/7 AI counselor & helpline</div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </Link>

        {/* Daily tip */}
        <div className="bg-card rounded-xl p-4 border border-border flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-secondary/15 flex items-center justify-center shrink-0">
            <Heart className="w-5 h-5 text-secondary" />
          </div>
          <div>
            <div className="text-xs font-medium text-secondary mb-1">Daily Tip</div>
            <div className="font-medium">Wash hands frequently</div>
            <p className="text-sm text-muted-foreground">Prevent the spread of cholera and other waterborne diseases.</p>
          </div>
        </div>
      </main>

      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
