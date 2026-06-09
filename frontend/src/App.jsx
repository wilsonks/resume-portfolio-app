import React from "react";
import { Box, useColorModeValue } from "@chakra-ui/react";
import Navbar from "./components/layout/Navbar";
import FloatingSocials from "./components/layout/FloatingSocials";
import Footer from "./components/layout/Footer";
import SectionDivider from "./components/layout/SectionDivider";
import HeroSection from "./components/sections/HeroSection";
import StatsSection from "./components/sections/StatsSection";
import AboutSection from "./components/sections/AboutSection";
import SkillsSection from "./components/sections/SkillsSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import ContactSection from "./components/sections/ContactSection";
import CertificationsSection from "./components/sections/CertificationsSection";

import { portfolioData } from "./data/portfolioData";

const App = () => {
  const glowOne = useColorModeValue("blue.100", "cyan.400");
  const glowTwo = useColorModeValue("purple.100", "purple.500");

  return (
    <Box minH="100vh" position="relative" overflow="hidden">
      <Box
        position="absolute"
        top="-120px"
        left="-120px"
        width="300px"
        height="300px"
        bg={glowOne}
        filter="blur(120px)"
        opacity={0.18}
        borderRadius="full"
      />
      <Box
        position="absolute"
        top="28%"
        right="-100px"
        width="280px"
        height="280px"
        bg={glowTwo}
        filter="blur(140px)"
        opacity={0.15}
        borderRadius="full"
      />

      <Navbar resumeUrl={portfolioData.profile.resumeUrl} />
      <FloatingSocials socials={portfolioData.socials} />
      <HeroSection profile={portfolioData.profile} />
      <StatsSection stats={portfolioData.stats} />
      <SectionDivider />
      <AboutSection profile={portfolioData.profile} />
      <SectionDivider />
      <SkillsSection skills={portfolioData.skills} />
      <SectionDivider />
      <ProjectsSection projects={portfolioData.projects} />
      <SectionDivider />
      <ExperienceSection experience={portfolioData.experience} />
      <SectionDivider />
      <CertificationsSection certifications={portfolioData.certifications} />
      <SectionDivider />
      <ContactSection profile={portfolioData.profile} />
      <Footer />
    </Box>
  );
};

export default App;
