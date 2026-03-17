import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import HeroSection from './components/HeroSection';
import ServiceSelection from './components/ServiceSelection';
import AboutSection from './components/AboutSection';
import WhyChooseUs from './components/WhyChooseUs';
import TargetAudience from './components/TargetAudience';
import ProcessFlow from './components/ProcessFlow';
import FAQ from './components/FAQ';
import LatestBlog from './components/LatestBlog';
import FinalCTA from './components/FinalCTA';

const HomePage = () => {
  useEffect(() => {
    document.title = 'PROTAGONIST. | バリ島・セブ島留学で人生の主人公になる';
    const metaDescription = document.querySelector('meta[name=\"description\"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'PROTAGONIST.は大阪発のバリ島・セブ島留学斡旋サービス。リゾート地で英語を学び、人生の主人公として新しい一歩を踏み出しませんか？無料LINE相談受付中。');
    }
  }, []);

  return (
    <div className="min-h-screen bg-sand-50">
      <Header />
      <main>
        <HeroSection />
        <ServiceSelection />
        <AboutSection />
        <WhyChooseUs />
        <TargetAudience />
        <ProcessFlow />
        <FAQ />
        <LatestBlog />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;