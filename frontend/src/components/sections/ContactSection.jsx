import React from "react";
import {
  Box,
  Container,
  Heading,
  Input,
  SimpleGrid,
  Text,
  Textarea,
  VStack,
  useColorModeValue
} from "@chakra-ui/react";
import MotionFadeIn from "../ui/MotionFadeIn";
import AnimatedButton from "../ui/AnimatedButton";

const ContactSection = ({ profile }) => {
  const cardBg = useColorModeValue("whiteAlpha.800", "rgba(255,255,255,0.06)");
  const muted = useColorModeValue("gray.600", "gray.300");

  return (
    <Box id="contact" py={20}>
      <Container maxW="1200px">
        <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={10}>
          <MotionFadeIn>
            <Text color="cyan.300" mb={3} fontWeight="bold">
              Contact
            </Text>
            <Heading mb={5} fontSize={{ base: "3xl", md: "4xl" }}>
              Let’s create something exceptional.
            </Heading>
            <Text color={muted} fontSize="lg" lineHeight="1.8">
              Whether you need a polished portfolio, a scalable full-stack app,
              or a modern frontend experience, I’d love to hear about it.
            </Text>
            <Text mt={6} color="gray.400">
              Reach me directly: {profile.email}
            </Text>
          </MotionFadeIn>

          <MotionFadeIn delay={0.15}>
            <Box
              p={8}
              borderRadius="28px"
              bg={cardBg}
              border="1px solid rgba(255,255,255,0.10)"
              boxShadow="0 18px 60px rgba(0,0,0,0.15)"
            >
              <VStack spacing={4}>
                <Input placeholder="Your name" size="lg" bg="whiteAlpha.100" border="none" />
                <Input placeholder="Your email" size="lg" bg="whiteAlpha.100" border="none" />
                <Textarea
                  placeholder="Tell me about your project"
                  size="lg"
                  bg="whiteAlpha.100"
                  border="none"
                  rows={6}
                />
                <AnimatedButton width="full" size="lg">
                  Send Message
                </AnimatedButton>
              </VStack>
            </Box>
          </MotionFadeIn>
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default ContactSection;