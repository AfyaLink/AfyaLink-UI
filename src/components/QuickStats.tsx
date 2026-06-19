import { Calendar, Clock, Heart, Activity } from "lucide-react";

const stats = [
  {
    label: "Next Appointment",
    value: "Jan 15",
    subtext: "Dr. Namugera",
    icon: Calendar,
    color: "text-primary",
  },
  {
    label: "Medications",
    value: "3 Active",
    subtext: "2 refills needed",
    icon: Heart,
    color: "text-secondary",
  },
];

export function QuickStats() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="stat-card animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start justify-between mb-3">
              <Icon className={`w-5 h-5 ${stat.color}`} />
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                {stat.label}
              </span>
            </div>
            <p className="text-xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground mt-1">{stat.subtext}</p>
          </div>
        );
      })}
    </div>
  );
}
