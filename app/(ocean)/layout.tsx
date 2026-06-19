import StarField from "@/components/StarField";

// Shared backdrop for /work and the project pages: just the subtle star field.
// The fish (FloatingCreatures) live on the home page only, so the work grid and
// project writeups read clearly.
export default function OceanLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <StarField count={80} />
      {children}
    </>
  );
}
