import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import RegionalAwareness from "@/components/RegionalAwareness";
import VirtualDrills from "@/components/VirtualDrills";
import ProgressTracker from "@/components/ProgressTracker";
import Leaderboard from "@/components/Leaderboard";
import Dashboard from "@/components/Dashboard";
import EmergencyContacts from "@/components/EmergencyContacts";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Features />
        <RegionalAwareness />
        <VirtualDrills />
        <ProgressTracker />
        <Leaderboard />
        <Dashboard />
        <EmergencyContacts />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
