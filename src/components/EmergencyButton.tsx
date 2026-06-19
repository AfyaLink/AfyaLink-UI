import { Phone, AlertTriangle } from "lucide-react";

interface EmergencyButtonProps {
  onClick?: () => void;
}

export function EmergencyButton({ onClick }: EmergencyButtonProps) {
  return (
    <button
      onClick={onClick}
      className="emergency-button w-full flex items-center justify-center gap-3"
    >
      <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center animate-pulse-soft">
        <Phone className="w-5 h-5" />
      </div>
      <div className="text-left">
        <p className="font-bold text-lg">Emergency Help</p>
        <p className="text-sm opacity-90">Get immediate assistance</p>
      </div>
      <AlertTriangle className="w-6 h-6 ml-auto" />
    </button>
  );
}
