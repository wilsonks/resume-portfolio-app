import React from "react";
import {
  Badge,
  Box,
  Container,
  Heading,
  HStack,
  Stack,
  Text,
  VStack,
  useColorModeValue
} from "@chakra-ui/react";
import MotionFadeIn from "../ui/MotionFadeIn";
import TypewriterText from "../ui/TypewriterText";
import AnimatedButton from "../ui/AnimatedButton";

const HeroSection = ({ profile }) => {
  const cardBg = useColorModeValue("rgba(255,255,255,0.75)", "rgba(255,255,255,0.08)");
  const border = useColorModeValue("rgba(15,23,42,0.08)", "rgba(255,255,255,0.10)");

  return (
    <Box pt={{ base: 20, md: 28 }} pb={{ base: 16, md: 20 }}>
      <Container maxW="1200px">
        <Stack direction={{ base: "column", lg: "row" }} spacing={12} align="center">
          <MotionFadeIn flex="1">
            <VStack align={{ base: "center", lg: "start" }} spacing={6}>
              <Badge px={4} py={1.5} borderRadius="full" bg="whiteAlpha.200" color="cyan.300">
                Available for exciting opportunities
              </Badge>

              <TypewriterText
                words={[
                  "Full Stack Developer",
                  "React + Spring Boot Builder",
                  "Premium UI Enthusiast"
                ]}
              />

              <Heading
                fontSize={{ base: "4xl", md: "6xl", lg: "7xl" }}
                lineHeight="1"
                textAlign={{ base: "center", lg: "left" }}
              >
                Build a brand,
                <Box
                  as="span"
                  display="block"
                  bgGradient="linear(to-r, cyan.300, blue.400, purple.400)"
                  bgClip="text"
                >
                  not just a website.
                </Box>
              </Heading>

              <Text
                fontSize={{ base: "md", md: "xl" }}
                maxW="680px"
                color={useColorModeValue("gray.600", "gray.300")}
                textAlign={{ base: "center", lg: "left" }}
              >
                {profile.subtitle}
              </Text>

              <HStack spacing={4} flexWrap="wrap" justify={{ base: "center", lg: "flex-start" }}>
                <AnimatedButton as="a" href="#projects" size="lg">
                  Explore Projects
                </AnimatedButton>
                <AnimatedButton as="a" href={profile.resumeUrl} size="lg" variant="outline">
                  Download Resume
                </AnimatedButton>
              </HStack>
            </VStack>
          </MotionFadeIn>

          <MotionFadeIn flex="1" delay={0.2}>
            <Box
              maxW="440px"
              w="full"
              p={8}
              bg={cardBg}
              border={`1px solid ${border}`}
              borderRadius="28px"
              boxShadow="0 20px 80px rgba(0,0,0,0.25)"
              backdropFilter="blur(14px)"
            >
              <Text color="gray.400" mb={3}>
                Profile
              </Text>
              <Heading size="lg" mb={2}>
                {profile.name}
              </Heading>
              <Text color="cyan.300" fontWeight="bold" mb={4}>
                {profile.title}
              </Text>
              <Text color={useColorModeValue("gray.700", "gray.300")} lineHeight="1.8">
                {profile.bio}
              </Text>
            </Box>
          </MotionFadeIn>
        </Stack>
      </Container>
    </Box>
  );
};

export default HeroSection;