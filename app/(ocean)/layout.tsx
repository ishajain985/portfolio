import StarField from "@/components/StarField";
import FloatingCreatures from "@/components/FloatingCreatures";

// This layout stays mounted while navigating between /work and any project page,
// so the fish keep swimming. It only remounts (and resets) when you come from home.
export default function OceanLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <StarField count={80} />
      <FloatingCreatures />
      {children}
    </>
  );
}
