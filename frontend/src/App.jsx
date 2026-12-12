import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AnalyzerSection from "./components/AnalyzerSection";
import ProblemSolution from "./components/ProblemSolution";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import TechStack from "./components/TechStack";
import TeamSection from "./components/TeamSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <AnalyzerSection />
        <ProblemSolution />
        <Features />
        <HowItWorks />
        <TechStack />
        <TeamSection />
      </main>
      <Footer />
    </div>
  );
}
