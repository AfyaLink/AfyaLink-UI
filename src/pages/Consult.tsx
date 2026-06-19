import { useState } from "react";
import {
  Search,
  Star,
  Video,
  Phone,
  MessageCircle,
  Calendar,
  Clock,
  ChevronRight,
  Filter,
  ArrowLeft,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BottomNavigation } from "@/components/BottomNavigation";
import { Link, useNavigate } from "react-router-dom";

const specialties = [
  "All",
  "General",
  "Pediatrics",
  "Gynecology",
  "Cardiology",
  "Dermatology",
  "Mental Health",
];

const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Nakamya",
    specialty: "General Practitioner",
    rating: 4.9,
    reviews: 234,
    experience: "10 years",
    available: true,
    nextSlot: "Today, 2:30 PM",
    consultationFee: "UGX 25,000",
    image: null,
    languages: ["English", "Luganda"],
  },
  {
    id: 2,
    name: "Dr. James Okello",
    specialty: "Pediatrician",
    rating: 4.8,
    reviews: 189,
    experience: "8 years",
    available: true,
    nextSlot: "Tomorrow, 10:00 AM",
    consultationFee: "UGX 30,000",
    image: null,
    languages: ["English", "Swahili"],
  },
  {
    id: 3,
    name: "Dr. Grace Achieng",
    specialty: "Gynecologist",
    rating: 4.9,
    reviews: 312,
    experience: "15 years",
    available: false,
    nextSlot: "Jan 15, 9:00 AM",
    consultationFee: "UGX 35,000",
    image: null,
    languages: ["English", "Luganda", "Swahili"],
  },
  {
    id: 4,
    name: "Dr. Peter Mugisha",
    specialty: "Cardiologist",
    rating: 4.7,
    reviews: 156,
    experience: "12 years",
    available: true,
    nextSlot: "Today, 4:00 PM",
    consultationFee: "UGX 40,000",
    image: null,
    languages: ["English"],
  },
];

const upcomingConsultations = [
  {
    id: 1,
    doctor: "Dr. Sarah Nakamya",
    specialty: "General Practitioner",
    date: "Today",
    time: "2:30 PM",
    type: "video",
  },
];

export default function Consult() {
  const [activeTab, setActiveTab] = useState("consult");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSpecialty = selectedSpecialty === "All" || doctor.specialty.toLowerCase().includes(selectedSpecialty.toLowerCase());
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSpecialty && matchesSearch;
  });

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
            <h1 className="text-xl font-bold text-foreground">Consult a Doctor</h1>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search doctors, specialties..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-12 rounded-xl bg-muted text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2">
              <Filter className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          {/* Specialty Filters */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {specialties.map((specialty) => (
              <button
                key={specialty}
                onClick={() => setSelectedSpecialty(specialty)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedSpecialty === specialty
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {specialty}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="px-4 py-6 max-w-2xl mx-auto space-y-6">
        {/* Upcoming Consultation */}
        {upcomingConsultations.length > 0 && (
          <div className="space-y-3">
            <h2 className="font-semibold text-foreground">Your Upcoming Consultation</h2>
            {upcomingConsultations.map((consult) => (
              <div key={consult.id} className="bg-gradient-to-r from-primary to-primary/80 rounded-xl p-4 text-primary-foreground">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="font-semibold">{consult.doctor}</div>
                    <div className="text-sm text-primary-foreground/80">{consult.specialty}</div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Video className="w-5 h-5" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" /> {consult.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" /> {consult.time}
                    </span>
                  </div>
                  <Button size="sm" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                    Join Now
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Consultation Types */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card rounded-xl p-4 border border-border text-center">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
              <Video className="w-5 h-5 text-primary" />
            </div>
            <div className="text-sm font-medium text-foreground">Video Call</div>
            <div className="text-xs text-muted-foreground">Face-to-face</div>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border text-center">
            <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-2">
              <Phone className="w-5 h-5 text-secondary" />
            </div>
            <div className="text-sm font-medium text-foreground">Audio Call</div>
            <div className="text-xs text-muted-foreground">Voice only</div>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border text-center">
            <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-2">
              <MessageCircle className="w-5 h-5 text-success" />
            </div>
            <div className="text-sm font-medium text-foreground">Chat</div>
            <div className="text-xs text-muted-foreground">Text-based</div>
          </div>
        </div>

        {/* Doctors List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-foreground">Available Doctors</h2>
            <span className="text-sm text-muted-foreground">{filteredDoctors.length} doctors</span>
          </div>

          <div className="space-y-4">
            {filteredDoctors.map((doctor) => (
              <div key={doctor.id} className="bg-card rounded-xl p-4 border border-border">
                <div className="flex gap-4">
                  {/* Avatar */}
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center shrink-0">
                    <span className="text-xl font-bold text-primary">
                      {doctor.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-foreground">{doctor.name}</h3>
                        <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                      </div>
                      <button className="text-muted-foreground hover:text-destructive">
                        <Heart className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Rating & Experience */}
                    <div className="flex items-center gap-3 mt-2 text-sm">
                      <span className="flex items-center gap-1 text-amber-500">
                        <Star className="w-4 h-4 fill-current" />
                        {doctor.rating}
                      </span>
                      <span className="text-muted-foreground">({doctor.reviews} reviews)</span>
                      <span className="text-muted-foreground">• {doctor.experience}</span>
                    </div>

                    {/* Availability */}
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                        doctor.available
                          ? "bg-success/10 text-success"
                          : "bg-muted text-muted-foreground"
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${doctor.available ? "bg-success" : "bg-muted-foreground"}`} />
                        {doctor.available ? "Available" : "Busy"}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Next: {doctor.nextSlot}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                      <span className="text-sm font-medium text-foreground">{doctor.consultationFee}</span>
                      <Button size="sm" className="gap-1">
                        Book Now <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <BottomNavigation activeTab={activeTab} onTabChange={(tab) => {
        setActiveTab(tab);
        if (tab === "home") navigate("/home");
        else if (tab !== "consult") navigate(`/${tab}`);
      }} />
    </div>
  );
}
