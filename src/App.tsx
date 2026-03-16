
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import RatesSection from './components/RatesSection';
import ProcessSection from './components/ProcessSection';
import ChatSimulationSection from './components/ChatSimulationSection';
import MiddleSection from './components/MiddleSection';
import TrustSection from './components/TrustSection';
import ReviewSection from './components/ReviewSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import FloatingChat from './components/FloatingChat';

function App() {
  return (
    <div className="font-pretendard text-[#191919] bg-white overflow-x-hidden pt-[60px] md:pt-[70px]">
      <Header />
      
      <main>
        <HeroSection />
        <RatesSection />
        <ProcessSection />
        <ChatSimulationSection />
        <MiddleSection />
        <TrustSection />
        <ReviewSection />
        <FAQSection />
      </main>

      <Footer />
      <FloatingChat />
    </div>
  );
}

export default App;
