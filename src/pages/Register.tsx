import { useState } from "react";
import { Activity, Eye, EyeOff, ArrowLeft, Check, User, Stethoscope, Truck, Brain, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { setRole as persistRole, UserRole } from "@/lib/role";

const roles = [
  { id: "patient", label: "Patient", icon: User, desc: "Get care & track health" },
  { id: "community", label: "Community Member", icon: Users, desc: "Report outbreaks & disasters" },
  { id: "health_worker", label: "Health Worker", icon: Stethoscope, desc: "Provide consultations" },
  { id: "ambulance", label: "Ambulance Team", icon: Truck, desc: "Respond to emergencies" },
  { id: "counselor", label: "Counselor", icon: Brain, desc: "Mental health support" },
];

const passwordRequirements = [
  { id: "length", label: "At least 8 characters", check: (p: string) => p.length >= 8 },
  { id: "uppercase", label: "One uppercase letter", check: (p: string) => /[A-Z]/.test(p) },
  { id: "number", label: "One number", check: (p: string) => /[0-9]/.test(p) },
];

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("patient");
  const [formData, setFormData] = useState({
    fullName: "", email: "", phone: "", nin: "", district: "", password: "",
  });
  const navigate = useNavigate();

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormData((p) => ({ ...p, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    persistRole(role as UserRole);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="p-4">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4" /><span className="text-sm">Back to home</span>
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-xl">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Activity className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold">AfyaLink</span>
            </div>
            <h1 className="text-2xl font-bold mb-1">Create Your Account</h1>
            <p className="text-muted-foreground">Join the integrated health platform</p>
          </div>

          {/* Role */}
          <div className="mb-6">
            <Label className="mb-3 block">I am registering as</Label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {roles.map((r) => (
                <button type="button" key={r.id} onClick={() => setRole(r.id)}
                  className={cn(
                    "p-3 rounded-xl border text-left transition-all",
                    role === r.id ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "border-border hover:border-primary/40"
                  )}>
                  <r.icon className={cn("w-5 h-5 mb-1", role === r.id ? "text-primary" : "text-muted-foreground")} />
                  <div className="font-medium text-sm">{r.label}</div>
                  <div className="text-xs text-muted-foreground">{r.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input id="fullName" value={formData.fullName} onChange={handleChange("fullName")} className="h-12" placeholder="Enter your full name" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={formData.email} onChange={handleChange("email")} className="h-12" placeholder="you@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone (Mobile Money)</Label>
                <Input id="phone" type="tel" value={formData.phone} onChange={handleChange("phone")} className="h-12" placeholder="+256 700 000 000" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nin">National ID (NIN)</Label>
                <Input id="nin" value={formData.nin} onChange={handleChange("nin")} className="h-12" placeholder="CM..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="district">District</Label>
                <Input id="district" value={formData.district} onChange={handleChange("district")} className="h-12" placeholder="e.g. Kampala" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input id="password" type={showPassword ? "text" : "password"} value={formData.password} onChange={handleChange("password")} className="h-12 pr-12" placeholder="Create a password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <div className="mt-2 space-y-1">
                {passwordRequirements.map((req) => (
                  <div key={req.id} className={cn("flex items-center gap-2 text-sm", req.check(formData.password) ? "text-success" : "text-muted-foreground")}>
                    <Check className={cn("w-4 h-4", req.check(formData.password) ? "opacity-100" : "opacity-30")} />
                    <span>{req.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button type="submit" className="w-full h-12">Create Account</Button>
            <p className="text-xs text-center text-muted-foreground">
              Your data is protected under Uganda's Data Protection & Privacy Act (2019).
            </p>
          </form>

          <p className="text-center mt-6 text-muted-foreground">
            Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
