import Navbar from '../../components/landing/Navbar';
import HeroSection from '../../components/landing/HeroSection';
import BrandsSection from '../../components/landing/BrandsSection';
import FeaturesSection from '../../components/landing/FeaturesSection';
import DashboardAnalyticsSection from '../../components/landing/DashboardAnalyticsSection';
import MemberManagementSection from '../../components/landing/MemberManagementSection';
import QRAttendanceSection from '../../components/landing/QRAttendanceSection';
import TrainersSection from '../../components/landing/TrainersSection';
import WorkoutDietSection from '../../components/landing/WorkoutDietSection';
import PricingSection from '../../components/landing/PricingSection';
import TestimonialsSection from '../../components/landing/TestimonialsSection';
import FAQSection from '../../components/landing/FAQSection';
import Footer from '../../components/landing/Footer';

export default function LandingPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#050816', color: '#f1f5f9', overflowX: 'hidden' }}>
      <Navbar />
      <main>
        <HeroSection />
        <BrandsSection />
        <FeaturesSection />
        <DashboardAnalyticsSection />
        <MemberManagementSection />
        <QRAttendanceSection />
        <TrainersSection />
        <WorkoutDietSection />
        <PricingSection />
        <TestimonialsSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
