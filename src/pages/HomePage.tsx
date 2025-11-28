import LandingSection from "../components/LandingSection";

const HomePage: React.FC  = () => {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-accent/20">

      <main className="pt-0">
        <LandingSection />
      </main>

    </div>
  );
}

export default HomePage