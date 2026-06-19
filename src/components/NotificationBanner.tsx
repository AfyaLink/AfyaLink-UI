import { Bell, ChevronRight, X } from "lucide-react";
import { useState } from "react";

interface NotificationBannerProps {
  title: string;
  message: string;
  type?: "info" | "warning" | "success";
  onDismiss?: () => void;
  actionLabel?: string;
  onAction?: () => void;
}

export function NotificationBanner({
  title,
  message,
  type = "info",
  onDismiss,
  actionLabel,
  onAction,
}: NotificationBannerProps) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  const handleDismiss = () => {
    setIsVisible(false);
    onDismiss?.();
  };

  return (
    <div className="notification-banner animate-fade-in">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
        <Bell className="w-5 h-5 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-foreground text-sm">{title}</p>
        <p className="text-sm text-muted-foreground truncate">{message}</p>
      </div>
      {actionLabel && (
        <button
          onClick={onAction}
          className="flex items-center gap-1 text-primary font-medium text-sm hover:underline"
        >
          {actionLabel}
          <ChevronRight className="w-4 h-4" />
        </button>
      )}
      <button
        onClick={handleDismiss}
        className="p-1 hover:bg-muted rounded-full transition-colors"
      >
        <X className="w-4 h-4 text-muted-foreground" />
      </button>
    </div>
  );
}
