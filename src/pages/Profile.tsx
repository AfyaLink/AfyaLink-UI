import { useState } from "react";
import {
  User,
  Settings,
  Bell,
  Shield,
  CreditCard,
  HelpCircle,
  LogOut,
  ChevronRight,
  ArrowLeft,
  Camera,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Heart,
  FileText,
  Globe,
  Moon,
  Sun,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BottomNavigation } from "@/components/BottomNavigation";
import { Link, useNavigate } from "react-router-dom";

const menuItems = [
  {
    section: "Account",
    items: [
      { icon: User, label: "Personal Information", href: "#" },
      { icon: Shield, label: "Privacy & Security", href: "#" },
      { icon: Bell, label: "Notifications", href: "#", badge: "3" },
      { icon: CreditCard, label: "Payment Methods", href: "#" },
    ],
  },
  {
    section: "Preferences",
    items: [
      { icon: Globe, label: "Language", href: "#", value: "English" },
      { icon: Moon, label: "Dark Mode", href: "#", toggle: true },
    ],
  },
  {
    section: "Health",
    items: [
      { icon: Heart, label: "Health Goals", href: "#" },
      { icon: FileText, label: "Insurance Details", href: "#" },
    ],
  },
  {
    section: "Support",
    items: [
      { icon: HelpCircle, label: "Help Center", href: "#" },
      { icon: Phone, label: "Contact Support", href: "#" },
    ],
  },
];

const userProfile = {
  name: "Anita Nampeera Bukirwa",
  email: "anita.nampeera@email.com",
  phone: "+256 700 123 456",
  location: "Kampala, Uganda",
  memberSince: "January 2024",
  bloodType: "O+",
  emergencyContact: "+256 700 789 012",
};

const healthStats = [
  { label: "Consultations", value: "12" },
  { label: "Prescriptions", value: "8" },
  { label: "Lab Tests", value: "5" },
];

export default function Profile() {
  const [activeTab, setActiveTab] = useState("profile");
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-4 pt-12 pb-24 rounded-b-3xl">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Link to="/home">
              <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                <ArrowLeft className="w-5 h-5" />
              </button>
            </Link>
            <h1 className="text-xl font-bold">My Profile</h1>
            <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="px-4 -mt-16 max-w-2xl mx-auto space-y-6">
        {/* Profile Card */}
        <div className="bg-card rounded-2xl p-6 shadow-lg border border-border">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">AN</span>
              </div>
              <button className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">{userProfile.name}</h2>
              <p className="text-sm text-muted-foreground">Member since {userProfile.memberSince}</p>
              <span className="inline-flex items-center px-2 py-1 mt-2 rounded-full bg-success/10 text-success text-xs font-medium">
                Verified Account
              </span>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span className="text-foreground">{userProfile.email}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-muted-foreground" />
              <span className="text-foreground">{userProfile.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span className="text-foreground">{userProfile.location}</span>
            </div>
          </div>

          <Button variant="outline" className="w-full mt-4">
            Edit Profile
          </Button>
        </div>

        {/* Health Stats */}
        <div className="grid grid-cols-3 gap-3">
          {healthStats.map((stat) => (
            <div key={stat.label} className="bg-card rounded-xl p-4 border border-border text-center">
              <div className="text-2xl font-bold text-primary">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Quick Health Info */}
        <div className="bg-card rounded-xl p-4 border border-border">
          <h3 className="font-semibold text-foreground mb-3">Health Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-xs text-muted-foreground">Blood Type</div>
              <div className="font-medium text-foreground">{userProfile.bloodType}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Emergency Contact</div>
              <div className="font-medium text-foreground">{userProfile.emergencyContact}</div>
            </div>
          </div>
        </div>

        {/* Menu Sections */}
        {menuItems.map((section) => (
          <div key={section.section} className="space-y-2">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide px-1">
              {section.section}
            </h3>
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              {section.items.map((item, index) => (
                <button
                  key={item.label}
                  className={`w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors ${
                    index !== section.items.length - 1 ? "border-b border-border" : ""
                  }`}
                  onClick={() => {
                    if (item.toggle !== undefined) {
                      setDarkMode(!darkMode);
                    }
                  }}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="w-5 h-5 text-muted-foreground" />
                    <span className="font-medium text-foreground">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.badge && (
                      <span className="px-2 py-0.5 rounded-full bg-destructive text-destructive-foreground text-xs font-medium">
                        {item.badge}
                      </span>
                    )}
                    {item.value && (
                      <span className="text-sm text-muted-foreground">{item.value}</span>
                    )}
                    {item.toggle !== undefined ? (
                      <div className={`w-10 h-6 rounded-full flex items-center p-1 transition-colors ${
                        darkMode ? "bg-primary" : "bg-muted"
                      }`}>
                        <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                          darkMode ? "translate-x-4" : "translate-x-0"
                        }`}>
                          {darkMode ? (
                            <Moon className="w-3 h-3 text-primary m-0.5" />
                          ) : (
                            <Sun className="w-3 h-3 text-muted-foreground m-0.5" />
                          )}
                        </div>
                      </div>
                    ) : (
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Logout */}
        <Link to="/">
          <Button variant="outline" className="w-full gap-2 text-destructive border-destructive/20 hover:bg-destructive/10">
            <LogOut className="w-5 h-5" />
            Log Out
          </Button>
        </Link>

        {/* App Version */}
        <div className="text-center py-4">
          <p className="text-sm text-muted-foreground">AfyaLink v1.0.0</p>
          <p className="text-xs text-muted-foreground">Made with ❤️ in Uganda</p>
        </div>
      </main>

      <BottomNavigation activeTab={activeTab} onTabChange={(tab) => {
        setActiveTab(tab);
        if (tab === "home") navigate("/home");
        else if (tab !== "profile") navigate(`/${tab}`);
      }} />
    </div>
  );
}
