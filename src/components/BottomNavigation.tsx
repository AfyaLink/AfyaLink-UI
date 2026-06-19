import { Home, Calendar, Siren, Wallet, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  path: string;
  highlight?: boolean;
}

const navItems: NavItem[] = [
  { id: "home", label: "Home", icon: Home, path: "/home" },
  { id: "appointments", label: "Care", icon: Calendar, path: "/appointments" },
  { id: "sos", label: "SOS", icon: Siren, path: "/sos", highlight: true },
  { id: "wallet", label: "Wallet", icon: Wallet, path: "/wallet" },
  { id: "profile", label: "Profile", icon: User, path: "/profile" },
];

interface BottomNavigationProps {
  activeTab: string;
  onTabChange?: (tab: string) => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const navigate = useNavigate();
  return (
    <nav className="bottom-nav">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          if (item.highlight) {
            return (
              <button
                key={item.id}
                onClick={() => { onTabChange?.(item.id); navigate(item.path); }}
                className="flex flex-col items-center -mt-6"
              >
                <div className="w-14 h-14 rounded-full bg-[hsl(var(--emergency))] text-white flex items-center justify-center shadow-lg animate-pulse-soft">
                  <Icon className="w-7 h-7" />
                </div>
                <span className="text-xs font-semibold text-[hsl(var(--emergency))] mt-1">{item.label}</span>
              </button>
            );
          }
          return (
            <button
              key={item.id}
              onClick={() => { onTabChange?.(item.id); navigate(item.path); }}
              className={cn("bottom-nav-item", isActive && "active")}
            >
              <Icon className={cn("w-5 h-5 transition-colors", isActive ? "text-primary" : "text-muted-foreground")} />
              <span className={cn("text-xs font-medium transition-colors", isActive ? "text-primary" : "text-muted-foreground")}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
