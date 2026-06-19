import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import SOS from "./pages/SOS";
import Ambulance from "./pages/Ambulance";
import Surveillance from "./pages/Surveillance";
import Appointments from "./pages/Appointments";
import Reminders from "./pages/Reminders";
import MentalHealth from "./pages/MentalHealth";
import HealthWallet from "./pages/HealthWallet";
import CallCentre from "./pages/CallCentre";
import Disaster from "./pages/Disaster";
import NotFound from "./pages/NotFound";
import RoleRouter from "./pages/RoleRouter";
import HealthWorkerDashboard from "./pages/HealthWorkerDashboard";
import AmbulanceDashboard from "./pages/AmbulanceDashboard";
import CounselorDashboard from "./pages/CounselorDashboard";
import CommunityDashboard from "./pages/CommunityDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<RoleRouter />} />
          <Route path="/home" element={<Home />} />
          <Route path="/provider-dashboard" element={<HealthWorkerDashboard />} />
          <Route path="/ambulance-dashboard" element={<AmbulanceDashboard />} />
          <Route path="/counselor-dashboard" element={<CounselorDashboard />} />
          <Route path="/community-dashboard" element={<CommunityDashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/sos" element={<SOS />} />
          <Route path="/ambulance" element={<Ambulance />} />
          <Route path="/surveillance" element={<Surveillance />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/reminders" element={<Reminders />} />
          <Route path="/mental-health" element={<MentalHealth />} />
          <Route path="/wallet" element={<HealthWallet />} />
          <Route path="/call-centre" element={<CallCentre />} />
          <Route path="/disaster" element={<Disaster />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
