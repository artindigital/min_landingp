import React from 'react';
import WebinarBanner from './components/WebinarBanner';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import HughMessage from './components/HughMessage';
import WhyNow from './components/WhyNow';
import VideoSection from './components/VideoSection';
import DemoSection from './components/DemoSection';
import GcseSection from './components/GcseSection';
import CurriculumGrid from './components/CurriculumGrid';
import InfoTabs from './components/InfoTabs';
import Logistics from './components/Logistics';
import PathwayOptions from './components/PathwayOptions';
import FAQ from './components/FAQ';
import JoinForm from './components/JoinForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans bg-slate-50 selection:bg-violet-200">
      {/* <WebinarBanner /> */}
      <Navigation />
      <main>
        <Hero />
        <WhyNow />
        <VideoSection />
        <CurriculumGrid />
        <GcseSection />
        <InfoTabs />
        <PathwayOptions />
        <Logistics />
        <JoinForm />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default App;