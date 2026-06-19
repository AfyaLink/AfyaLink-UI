import {
  Brain, MessageCircle, Phone, Heart, Calendar, ClipboardList,
  TrendingUp, AlertTriangle, ChevronRight,
} from "lucide-react";
import { RoleHeader } from "@/components/RoleHeader";
import { Button } from "@/components/ui/button";

const sessions = [
  { name: "Anonymous · #A-4421", topic: "Anxiety · workplace stress", risk: "low", waiting: "2 min" },
  { name: "Brenda K.", topic: "Postnatal depression follow-up", risk: "medium", waiting: "5 min" },
  { name: "Anonymous · #A-4418", topic: "Self-harm ideation", risk: "high", waiting: "just now" },
];

const upcoming = [
  { time: "11:00", client: "Daniel M.", mode: "Voice call" },
  { time: "13:30", client: "Group · Teen support", mode: "Video group" },
  { time: "15:00", client: "Faridah N.", mode: "Chat" },
];

const riskColor: Record<string, string> = {
  low: "bg-success/15 text-success",
  medium: "bg-accent/15 text-accent",
  high: "bg-[hsl(var(--emergency))]/15 text-[hsl(var(--emergency))]",
};

export default function CounselorDashboard() {
  return (
    <div className="min-h-screen bg-background pb-10">
      <RoleHeader title="Counseling Centre" name="Counselor Atim" subtitle="Tulia Mental Health Programme" />

      <main className="px-4 -mt-4 max-w-5xl mx-auto space-y-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Active chats", value: "4", icon: MessageCircle, color: "text-primary bg-primary/10" },
            { label: "Today's sessions", value: "9", icon: Calendar, color: "text-info bg-info/10" },
            { label: "High-risk flags", value: "2", icon: AlertTriangle, color: "text-[hsl(var(--emergency))] bg-[hsl(var(--emergency))]/10" },
            { label: "Mood avg.", value: "6.2/10", icon: TrendingUp, color: "text-success bg-success/10" },
          ].map((s) => (
            <div key={s.label} className="bg-card rounded-2xl p-4 border border-border">
              <div className={`w-9 h-9 rounded-lg ${s.color} flex items-center justify-center mb-3`}>
                <s.icon className="w-5 h-5" />
              </div>
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          <section className="md:col-span-2 bg-card rounded-2xl border border-border p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold flex items-center gap-2">
                <Brain className="w-4 h-4 text-success" /> Incoming Conversations
              </h2>
              <span className="text-xs text-muted-foreground">{sessions.length} in queue</span>
            </div>
            <ul className="divide-y divide-border">
              {sessions.map((s) => (
                <li key={s.name} className="py-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-success/10 text-success flex items-center justify-center">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{s.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{s.topic}</div>
                  </div>
                  <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${riskColor[s.risk]}`}>
                    {s.risk}
                  </span>
                  <span className="text-xs text-muted-foreground">{s.waiting}</span>
                  <Button size="sm">Open</Button>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-card rounded-2xl border border-border p-4">
            <h2 className="font-semibold mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" /> Today's Schedule
            </h2>
            <ul className="space-y-2">
              {upcoming.map((u) => (
                <li key={u.time + u.client} className="p-3 rounded-xl bg-muted/40 flex items-center gap-3">
                  <div className="text-sm font-semibold w-12">{u.time}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{u.client}</div>
                    <div className="text-xs text-muted-foreground">{u.mode}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="bg-card rounded-2xl border border-border p-4">
          <h2 className="font-semibold mb-3 flex items-center gap-2">
            <Heart className="w-4 h-4 text-secondary" /> Care Tools
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { icon: ClipboardList, label: "PHQ-9 Assessment" },
              { icon: Phone, label: "Crisis Hotline" },
              { icon: MessageCircle, label: "Send Resource" },
              { icon: TrendingUp, label: "Mood Reports" },
            ].map((t) => (
              <button key={t.label} className="p-3 rounded-xl border border-border hover:border-primary/40 hover:bg-muted/40 text-left transition">
                <t.icon className="w-5 h-5 text-primary mb-2" />
                <div className="text-xs font-medium">{t.label}</div>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
