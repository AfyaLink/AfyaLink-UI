import { Activity, Bell, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { ROLE_LABELS, getRole } from "@/lib/role";

interface Props {
  title: string;
  name: string;
  subtitle?: string;
}

export function RoleHeader({ title, name, subtitle }: Props) {
  const role = getRole();
  const navigate = useNavigate();
  return (
    <header className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-4 pt-10 pb-8 rounded-b-3xl">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center">
              <Activity className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg">AfyaLink</span>
          </Link>
          <div className="flex items-center gap-2">
            <button className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[hsl(var(--emergency))]" />
            </button>
            <button
              onClick={() => navigate("/login")}
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center"
              aria-label="Sign out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div>
          <div className="inline-block px-2 py-0.5 rounded-full bg-white/15 text-xs font-medium mb-2">
            {ROLE_LABELS[role]}
          </div>
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="text-primary-foreground/80 text-sm">
            {subtitle ?? `Welcome back, ${name}`}
          </p>
        </div>
      </div>
    </header>
  );
}
