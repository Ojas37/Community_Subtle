import { HeroSection } from "./components/sections/HeroSection";
import { AboutSection } from "./components/sections/AboutSection";
import { FeaturesSection } from "./components/sections/FeaturesSection";

function App() {
  return (
    <main className="w-full min-h-screen bg-black overflow-x-hidden font-sans">
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
    </main>
  );
}

export default App;
