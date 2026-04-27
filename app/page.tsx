import CulturaPrevencion from "@/components/CulturaPrevencion";
import HeroSection from "@/components/HeroSection";
import MembershipSection from "@/components/MembershipSection";
import SaberQueHacer from "@/components/SaberQueHacer";
import SocialCTA from "@/components/SocialCTA";
import StatsSection from "@/components/StatsSection";

export default function Home() {
  return (
    <main className="relative">
      <HeroSection />
      <StatsSection />
      <MembershipSection />
      <SaberQueHacer />
      <CulturaPrevencion />
      <SocialCTA />
    </main>
  );
}
