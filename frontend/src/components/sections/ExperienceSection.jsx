import React from "react";
import { Box, Container, Heading, Text, VStack, useColorModeValue } from "@chakra-ui/react";
import MotionFadeIn from "../ui/MotionFadeIn";

const ExperienceSection = ({ experience }) => {
  const lineColor = useColorModeValue("gray.300", "whiteAlpha.300");
  const cardBg = useColorModeValue("whiteAlpha.700", "whiteAlpha.100");
  const muted = useColorModeValue("gray.600", "gray.300");

  return (
    <Box id="experience" py={16}>
      <Container maxW="900px">
        <MotionFadeIn>
          <Text color="cyan.300" mb={3} fontWeight="bold">
            Experience
          </Text>
          <Heading mb={8} fontSize={{ base: "3xl", md: "4xl" }}>
            Professional journey
          </Heading>
        </MotionFadeIn>

        <VStack align="stretch" spacing={8} position="relative">
          <Box
            position="absolute"
            left={{ base: "10px", md: "16px" }}
            top="0"
            bottom="0"
            width="2px"
            bg={lineColor}
          />

          {experience.map((item, index) => (
            <MotionFadeIn key={item.id} delay={index * 0.1}>
              <Box position="relative" pl={{ base: 10, md: 16 }}>
                <Box
                  position="absolute"
                  left="0"
                  top="8px"
                  width="20px"
                  height="20px"
                  borderRadius="full"
                  bg="cyan.400"
                  boxShadow="0 0 0 6px rgba(34,211,238,0.15)"
                />

                <Box p={7} borderRadius="24px" bg={cardBg}>
                  <Heading size="md">{item.role}</Heading>
                  <Text color="cyan.300" fontWeight="bold" mt={2}>
                    {item.company}
                  </Text>
                  <Text color="gray.400" mb={4}>
                    {item.duration}
                  </Text>
                  <Text color={muted} lineHeight="1.8">
                    {item.description}
                  </Text>
                </Box>
              </Box>
            </MotionFadeIn>
          ))}
        </VStack>
      </Container>
    </Box>
  );
};

export default ExperienceSection;