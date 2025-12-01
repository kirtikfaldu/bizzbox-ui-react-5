import React from "react";
import AboutUsHero from "../components/AboutUsHero";
import TeamSection from "../components/TeamSection";
import TestimonialsSection from "../components/TestimonialsSection";
import WhoWeAre from "../components/WhoWeAre";
import ClientGrowthSection from "../components/ClientGrowthSection";
import ReliableAdvisorSection from "../components/ReliableAdvisorSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import AchievementsSection from "../components/AchievementsSection";
import PartnersSection from "../components/PartnersSection";

const HomePage = () => {
  return (
    <>
      <AboutUsHero />
      <WhoWeAre />
      <PartnersSection />
      <ClientGrowthSection />
      <TeamSection />
      <TestimonialsSection />
      <ReliableAdvisorSection />
      <AchievementsSection />
      <ContactSection />
      <Footer />
    </>
  );
};

export default HomePage;
