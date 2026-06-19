import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: "primary" | "secondary" | "accent" | "success" | "info" | "emergency";
  onClick?: () => void;
  badge?: string;
}

const colorClasses = {
  primary: "gradient-primary",
  secondary: "gradient-secondary",
  accent: "bg-accent",
  success: "bg-success",
  info: "bg-info",
  emergency: "bg-emergency",
};

export function ServiceCard({ icon: Icon, title, description, color, onClick, badge }: ServiceCardProps) {
  return (
    <div
      className="service-card group relative"
      onClick={onClick}
      role="button"
      tabIndex={0}
    >
      {badge && (
        <span className="absolute -top-2 -right-2 bg-secondary text-secondary-foreground text-xs font-semibold px-2 py-1 rounded-full">
          {badge}
        </span>
      )}
      <div className={cn("service-icon", colorClasses[color])}>
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}
