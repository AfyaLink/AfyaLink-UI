import { Lightbulb, ChevronRight } from "lucide-react";

interface HealthTipProps {
  title: string;
  description: string;
  category: string;
}

export function HealthTip({ title, description, category }: HealthTipProps) {
  return (
    <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-5 border border-primary/10">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
          <Lightbulb className="w-6 h-6 text-accent" />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-xs font-semibold text-primary uppercase tracking-wide">
            {category}
          </span>
          <h4 className="font-semibold text-foreground mt-1">{title}</h4>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
            {description}
          </p>
        </div>
        <button className="p-2 hover:bg-primary/10 rounded-full transition-colors">
          <ChevronRight className="w-5 h-5 text-primary" />
        </button>
      </div>
    </div>
  );
}
