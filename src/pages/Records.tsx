import { useState } from "react";
import {
  FileText,
  FlaskConical,
  Pill,
  Syringe,
  AlertCircle,
  Calendar,
  Download,
  ChevronRight,
  ArrowLeft,
  Search,
  Plus,
  Shield,
  Clock,
  TrendingUp,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BottomNavigation } from "@/components/BottomNavigation";
import { Link, useNavigate } from "react-router-dom";

const recordTabs = [
  { id: "visits", label: "Visits", icon: Calendar },
  { id: "labs", label: "Lab Results", icon: FlaskConical },
  { id: "prescriptions", label: "Prescriptions", icon: Pill },
  { id: "vaccinations", label: "Vaccinations", icon: Syringe },
  { id: "allergies", label: "Allergies", icon: AlertCircle },
];

const visitHistory = [
  {
    id: 1,
    date: "Jan 5, 2024",
    doctor: "Dr. Sarah Nakamya",
    specialty: "General Practitioner",
    diagnosis: "Upper Respiratory Infection",
    status: "completed",
  },
  {
    id: 2,
    date: "Dec 20, 2023",
    doctor: "Dr. James Okello",
    specialty: "Pediatrician",
    diagnosis: "Routine Checkup",
    status: "completed",
  },
  {
    id: 3,
    date: "Nov 15, 2023",
    doctor: "Dr. Grace Achieng",
    specialty: "Gynecologist",
    diagnosis: "ANC Visit - 20 weeks",
    status: "completed",
  },
];

const labResults = [
  {
    id: 1,
    testName: "Complete Blood Count",
    date: "Jan 5, 2024",
    status: "normal",
    lab: "MediLab Kampala",
  },
  {
    id: 2,
    testName: "Blood Sugar (Fasting)",
    date: "Jan 5, 2024",
    status: "normal",
    value: "95 mg/dL",
  },
  {
    id: 3,
    testName: "Malaria Test",
    date: "Dec 28, 2023",
    status: "negative",
    lab: "City Diagnostics",
  },
];

const prescriptions = [
  {
    id: 1,
    medication: "Amoxicillin 500mg",
    dosage: "1 tablet, 3 times daily",
    duration: "7 days",
    prescribedBy: "Dr. Sarah Nakamya",
    date: "Jan 5, 2024",
    status: "active",
  },
  {
    id: 2,
    medication: "Paracetamol 500mg",
    dosage: "1-2 tablets as needed",
    duration: "5 days",
    prescribedBy: "Dr. Sarah Nakamya",
    date: "Jan 5, 2024",
    status: "active",
  },
];

const vaccinations = [
  {
    id: 1,
    vaccine: "COVID-19 (Pfizer)",
    date: "Mar 15, 2023",
    dose: "Booster",
    nextDue: null,
  },
  {
    id: 2,
    vaccine: "Tetanus",
    date: "Jan 10, 2022",
    dose: "1st",
    nextDue: "Jan 2027",
  },
  {
    id: 3,
    vaccine: "Hepatitis B",
    date: "Jun 5, 2021",
    dose: "Complete",
    nextDue: null,
  },
];

const allergies = [
  {
    id: 1,
    allergen: "Penicillin",
    severity: "severe",
    reaction: "Anaphylaxis",
    diagnosed: "2019",
  },
  {
    id: 2,
    allergen: "Peanuts",
    severity: "moderate",
    reaction: "Skin rash, swelling",
    diagnosed: "2015",
  },
];

export default function Records() {
  const [activeTab, setActiveTab] = useState("records");
  const [selectedRecordTab, setSelectedRecordTab] = useState("visits");
  const navigate = useNavigate();

  const renderContent = () => {
    switch (selectedRecordTab) {
      case "visits":
        return (
          <div className="space-y-3">
            {visitHistory.map((visit) => (
              <div key={visit.id} className="bg-card rounded-xl p-4 border border-border">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-medium text-foreground">{visit.diagnosis}</h3>
                    <p className="text-sm text-muted-foreground">{visit.doctor}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{visit.date}</span>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                  <span className="text-xs text-muted-foreground">{visit.specialty}</span>
                  <Button variant="ghost" size="sm" className="text-primary gap-1">
                    View Details <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        );

      case "labs":
        return (
          <div className="space-y-3">
            {labResults.map((lab) => (
              <div key={lab.id} className="bg-card rounded-xl p-4 border border-border">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-medium text-foreground">{lab.testName}</h3>
                    {lab.value && <p className="text-sm text-primary font-medium">{lab.value}</p>}
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    lab.status === "normal" || lab.status === "negative"
                      ? "bg-success/10 text-success"
                      : "bg-destructive/10 text-destructive"
                  }`}>
                    {lab.status}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                  <span className="text-xs text-muted-foreground">{lab.date}</span>
                  <Button variant="ghost" size="sm" className="text-primary gap-1">
                    <Download className="w-4 h-4" /> Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        );

      case "prescriptions":
        return (
          <div className="space-y-3">
            {prescriptions.map((rx) => (
              <div key={rx.id} className="bg-card rounded-xl p-4 border border-border">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-medium text-foreground">{rx.medication}</h3>
                    <p className="text-sm text-muted-foreground">{rx.dosage}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    rx.status === "active"
                      ? "bg-success/10 text-success"
                      : "bg-muted text-muted-foreground"
                  }`}>
                    {rx.status}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground mb-3">
                  Duration: {rx.duration} • By {rx.prescribedBy}
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <span className="text-xs text-muted-foreground">{rx.date}</span>
                  <Button size="sm" variant="outline" className="gap-1">
                    Order Refill
                  </Button>
                </div>
              </div>
            ))}
          </div>
        );

      case "vaccinations":
        return (
          <div className="space-y-3">
            {vaccinations.map((vax) => (
              <div key={vax.id} className="bg-card rounded-xl p-4 border border-border">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-medium text-foreground">{vax.vaccine}</h3>
                    <p className="text-sm text-muted-foreground">Dose: {vax.dose}</p>
                  </div>
                  <Syringe className="w-5 h-5 text-success" />
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                  <span className="text-xs text-muted-foreground">Administered: {vax.date}</span>
                  {vax.nextDue && (
                    <span className="text-xs text-primary">Next due: {vax.nextDue}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        );

      case "allergies":
        return (
          <div className="space-y-3">
            {allergies.map((allergy) => (
              <div key={allergy.id} className={`bg-card rounded-xl p-4 border ${
                allergy.severity === "severe" ? "border-destructive/50" : "border-border"
              }`}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-medium text-foreground">{allergy.allergen}</h3>
                    <p className="text-sm text-muted-foreground">{allergy.reaction}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    allergy.severity === "severe"
                      ? "bg-destructive/10 text-destructive"
                      : "bg-amber-500/10 text-amber-500"
                  }`}>
                    {allergy.severity}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  Diagnosed: {allergy.diagnosed}
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full gap-2">
              <Plus className="w-4 h-4" /> Add Allergy
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4 mb-4">
            <Link to="/home">
              <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                <ArrowLeft className="w-5 h-5 text-foreground" />
              </button>
            </Link>
            <div>
              <h1 className="text-xl font-bold text-foreground">Health Records</h1>
              <p className="text-sm text-muted-foreground">Your complete medical history</p>
            </div>
          </div>
        </div>
      </header>

      <main className="px-4 py-6 max-w-2xl mx-auto space-y-6">
        {/* Security Notice */}
        <div className="bg-success/5 border border-success/20 rounded-xl p-4 flex items-center gap-3">
          <Shield className="w-5 h-5 text-success shrink-0" />
          <p className="text-sm text-foreground">
            Your records are encrypted and protected. Only you can access them.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card rounded-xl p-3 border border-border text-center">
            <div className="text-2xl font-bold text-primary">12</div>
            <div className="text-xs text-muted-foreground">Total Visits</div>
          </div>
          <div className="bg-card rounded-xl p-3 border border-border text-center">
            <div className="text-2xl font-bold text-success">5</div>
            <div className="text-xs text-muted-foreground">Lab Tests</div>
          </div>
          <div className="bg-card rounded-xl p-3 border border-border text-center">
            <div className="text-2xl font-bold text-secondary">3</div>
            <div className="text-xs text-muted-foreground">Active Rx</div>
          </div>
        </div>

        {/* Record Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {recordTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedRecordTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedRecordTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {renderContent()}
      </main>

      <BottomNavigation activeTab={activeTab} onTabChange={(tab) => {
        setActiveTab(tab);
        if (tab === "home") navigate("/home");
        else if (tab !== "records") navigate(`/${tab}`);
      }} />
    </div>
  );
}
