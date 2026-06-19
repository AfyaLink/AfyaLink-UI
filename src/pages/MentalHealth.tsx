import { useState } from "react";
import { ChevronLeft, Brain, Phone, Send, Smile, Frown, Meh, AlertTriangle, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { BottomNavigation } from "@/components/BottomNavigation";

export default function MentalHealth() {
  const [mood, setMood] = useState<string | null>(null);
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hi, I'm Tulia — your AfyaLink companion. How are you feeling today?" },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    setMessages((m) => [...m, { role: "user", text: input }, { role: "bot", text: "Thanks for sharing. Would you like to try a quick breathing exercise or talk to a counselor?" }]);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-background pb-28">
      <header className="bg-success text-success-foreground px-4 pt-12 pb-6">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <Link to="/home"><ChevronLeft className="w-6 h-6" /></Link>
          <div>
            <h1 className="text-xl font-bold">Mental Health Support</h1>
            <p className="text-sm text-success-foreground/80">24/7 AI chat & helplines</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-5 space-y-5">
        {/* Crisis */}
        <div className="rounded-2xl p-4 bg-[hsl(var(--emergency))]/10 border border-[hsl(var(--emergency))]/30 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-[hsl(var(--emergency))]" />
          <div className="flex-1">
            <div className="font-semibold text-[hsl(var(--emergency))]">In crisis?</div>
            <div className="text-xs text-muted-foreground">Toll-free 0800-200-300 · 24/7</div>
          </div>
          <Button size="sm" className="gap-1 bg-[hsl(var(--emergency))] hover:bg-[hsl(var(--emergency))]/90"><Phone className="w-4 h-4" /> Call</Button>
        </div>

        {/* Mood tracker */}
        <div className="bg-card rounded-2xl p-5 border border-border">
          <h2 className="font-semibold mb-3">How are you feeling?</h2>
          <div className="flex justify-around">
            {[
              { id: "good", Icon: Smile, label: "Good", color: "text-success" },
              { id: "ok", Icon: Meh, label: "Okay", color: "text-accent" },
              { id: "low", Icon: Frown, label: "Low", color: "text-[hsl(var(--emergency))]" },
            ].map((m) => (
              <button key={m.id} onClick={() => setMood(m.id)}
                className={`flex flex-col items-center gap-1 p-3 rounded-xl ${mood === m.id ? "bg-muted" : ""}`}>
                <m.Icon className={`w-8 h-8 ${m.color}`} />
                <span className="text-xs">{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Chatbot */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="px-4 py-3 border-b border-border flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-success/15 flex items-center justify-center"><Brain className="w-4 h-4 text-success" /></div>
            <div>
              <div className="font-medium text-sm">Tulia AI Counselor</div>
              <div className="text-xs text-success">● Online</div>
            </div>
          </div>
          <div className="p-4 space-y-3 max-h-72 overflow-y-auto">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-border flex gap-2">
            <Input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Type a message..." />
            <Button onClick={send} size="icon"><Send className="w-4 h-4" /></Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button className="bg-card rounded-xl p-4 border border-border text-left">
            <Heart className="w-5 h-5 text-secondary mb-2" />
            <div className="font-medium text-sm">Talk to counselor</div>
            <div className="text-xs text-muted-foreground">Schedule a session</div>
          </button>
          <button className="bg-card rounded-xl p-4 border border-border text-left">
            <Brain className="w-5 h-5 text-success mb-2" />
            <div className="font-medium text-sm">Wellbeing check</div>
            <div className="text-xs text-muted-foreground">2-min screening</div>
          </button>
        </div>
      </main>

      <BottomNavigation activeTab="home" />
    </div>
  );
}
