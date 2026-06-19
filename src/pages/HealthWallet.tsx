import { ChevronLeft, Wallet, Plus, ArrowDownLeft, ArrowUpRight, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BottomNavigation } from "@/components/BottomNavigation";

const txs = [
  { type: "in", label: "Mobile Money deposit", amount: "+UGX 10,000", date: "Today" },
  { type: "out", label: "Pharmacy — Panadol", amount: "-UGX 4,500", date: "Yesterday" },
  { type: "in", label: "Family contribution", amount: "+UGX 20,000", date: "2 days ago" },
  { type: "out", label: "Ambulance fee", amount: "-UGX 15,000", date: "1 week ago" },
];

const quick = [2000, 5000, 10000, 20000];

export default function HealthWallet() {
  return (
    <div className="min-h-screen bg-background pb-28">
      <header className="bg-gradient-to-br from-primary to-primary/70 text-primary-foreground px-4 pt-12 pb-10 rounded-b-3xl">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Link to="/home"><ChevronLeft className="w-6 h-6" /></Link>
            <h1 className="text-xl font-bold">Health Wallet</h1>
          </div>
          <div className="text-primary-foreground/80 text-sm">Available balance</div>
          <div className="text-4xl font-bold">UGX 45,500</div>
          <div className="text-xs text-primary-foreground/70 mt-1">For hospital bills, medicines, ambulance & labs</div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 -mt-6 space-y-5">
        <div className="bg-card rounded-2xl p-4 shadow-card border border-border grid grid-cols-2 gap-3">
          <Button className="gap-2"><Plus className="w-4 h-4" /> Top up</Button>
          <Button variant="outline" className="gap-2"><ArrowUpRight className="w-4 h-4" /> Pay bill</Button>
        </div>

        <div className="bg-card rounded-2xl p-4 border border-border">
          <h2 className="font-semibold mb-3">Quick deposit (Mobile Money)</h2>
          <div className="grid grid-cols-4 gap-2">
            {quick.map((a) => (
              <button key={a} className="py-3 rounded-xl border border-border hover:bg-muted text-sm font-medium">
                {a.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-card rounded-xl p-4 border border-border">
            <Shield className="w-5 h-5 text-success mb-2" />
            <div className="font-medium text-sm">Micro-insurance</div>
            <div className="text-xs text-muted-foreground">Active · UGX 5K/mo</div>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border">
            <Users className="w-5 h-5 text-secondary mb-2" />
            <div className="font-medium text-sm">Family plan</div>
            <div className="text-xs text-muted-foreground">4 members</div>
          </div>
        </div>

        <div>
          <h2 className="font-semibold mb-3">Recent transactions</h2>
          <div className="bg-card rounded-2xl border border-border divide-y divide-border">
            {txs.map((t, i) => (
              <div key={i} className="p-4 flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center ${t.type === "in" ? "bg-success/10 text-success" : "bg-[hsl(var(--emergency))]/10 text-[hsl(var(--emergency))]"}`}>
                  {t.type === "in" ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{t.label}</div>
                  <div className="text-xs text-muted-foreground">{t.date}</div>
                </div>
                <div className={`text-sm font-semibold ${t.type === "in" ? "text-success" : "text-foreground"}`}>{t.amount}</div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-muted-foreground text-center">Wallet funds can only be used for approved health services.</p>
      </main>

      <BottomNavigation activeTab="wallet" />
    </div>
  );
}
