import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import SloganSection from '../components/SloganSection';
import SurveyForm from '../components/SurveyForm';
import StatsSection from '../components/StatsSection';
import FeaturesCarousel from '../components/FeaturesCarousel';
import TestimonialSection from '../components/TestimonialSection';
import FAQSection from '../components/FAQSection';
import CTASection from '../components/CTASection';
import TopTeachersSection from '../components/TopTeachersSection';
import ScrollToTop from '../components/ScrollToTop';
import VideoPreviewSection from '../components/VideoPreviewSection';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <SloganSection />
        <VideoPreviewSection />
        <FeaturesCarousel />
        <StatsSection />
        <TopTeachersSection />
        <TestimonialSection />
        <FAQSection />
        <CTASection />
        <SurveyForm />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}