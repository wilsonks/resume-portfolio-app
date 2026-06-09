import React from "react";
import { Box, Container, Heading, Link, SimpleGrid, Text, useColorModeValue } from "@chakra-ui/react";
import MotionFadeIn from "../ui/MotionFadeIn";

const AboutSection = ({ profile }) => {
  const cardBg = useColorModeValue("whiteAlpha.700", "whiteAlpha.100");
  const textMuted = useColorModeValue("gray.600", "gray.300");

  return (
    <Box id="about" py={16}>
      <Container maxW="1200px">
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
          <MotionFadeIn>
            <Text color="cyan.300" mb={3} fontWeight="bold">
              About
            </Text>
            <Heading mb={5} fontSize={{ base: "3xl", md: "4xl" }}>
              I build digital experiences that feel premium.
            </Heading>
            <Text color={textMuted} lineHeight="1.9" fontSize="lg">
              {profile.bio}
            </Text>
          </MotionFadeIn>

          <MotionFadeIn delay={0.15}>
            <Box p={8} borderRadius="28px" bg={cardBg}>
              <Text color="gray.400" mb={2}>Email</Text>
              <Text mb={5} fontSize="lg">{profile.email}</Text>

              <Text color="gray.400" mb={2}>GitHub</Text>
              <Link href={profile.github} isExternal mb={5} display="block" fontSize="lg" color="cyan.300">
                {profile.github}
              </Link>

              <Text color="gray.400" mb={2}>LinkedIn</Text>
              <Link href={profile.linkedin} isExternal fontSize="lg" color="cyan.300">
                {profile.linkedin}
              </Link>
            </Box>
          </MotionFadeIn>
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default AboutSection;