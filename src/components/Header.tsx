import { Bell, Menu, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface HeaderProps {
  userName?: string;
  onMenuClick?: () => void;
  notificationCount?: number;
}

export function Header({ userName = "Anita", onMenuClick, notificationCount = 2 }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 py-4 bg-card/80 backdrop-blur-lg sticky top-0 z-40 border-b border-border/50">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="p-2 hover:bg-muted rounded-xl transition-colors lg:hidden"
        >
          <Menu className="w-5 h-5 text-foreground" />
        </button>
        <div>
          <p className="text-sm text-muted-foreground">Good morning,</p>
          <h1 className="text-lg font-bold text-foreground">{userName} 👋</h1>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <button className="p-2 hover:bg-muted rounded-xl transition-colors">
          <Search className="w-5 h-5 text-muted-foreground" />
        </button>
        <button className="p-2 hover:bg-muted rounded-xl transition-colors relative">
          <Bell className="w-5 h-5 text-muted-foreground" />
          {notificationCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-emergency text-emergency-foreground text-xs font-bold rounded-full flex items-center justify-center">
              {notificationCount}
            </span>
          )}
        </button>
        <Avatar className="w-10 h-10 border-2 border-primary/20">
          <AvatarImage src="" />
          <AvatarFallback className="bg-primary/10 text-primary font-semibold">AN</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
