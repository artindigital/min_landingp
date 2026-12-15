import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import GcseSection from './components/GcseSection';
import PathwayOptions from './components/PathwayOptions';
import CurriculumGrid from './components/CurriculumGrid';
import Logistics from './components/Logistics';
import FAQ from './components/FAQ';
import JoinForm from './components/JoinForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans bg-slate-50 selection:bg-violet-200">
      <Navigation />
      <main>
        <Hero />
        <GcseSection />
        <PathwayOptions />
        <CurriculumGrid />
        <Logistics />
        <JoinForm />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default App;