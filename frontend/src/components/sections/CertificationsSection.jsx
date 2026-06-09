import React from "react";
import {
  Box,
  Button,
  Container,
  Heading,
  HStack,
  SimpleGrid,
  Tag,
  Text,
  useColorModeValue,
  VStack
} from "@chakra-ui/react";
import MotionFadeIn from "../ui/MotionFadeIn";
import AnimatedButton from "../ui/AnimatedButton";

const CertificationsSection = ({ certifications }) => {
  const cardBg = useColorModeValue("whiteAlpha.800", "rgba(255,255,255,0.06)");
  const muted = useColorModeValue("gray.600", "gray.300");

  return (
    <Box id="certifications" py={16}>
      <Container maxW="1200px">
        <MotionFadeIn>
          <Text color="cyan.300" mb={3} fontWeight="bold">
            Certifications
          </Text>
          <Heading mb={8} fontSize={{ base: "3xl", md: "4xl" }}>
            Credentials that validate my skills
          </Heading>
        </MotionFadeIn>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
          {certifications.map((cert, index) => (
            <MotionFadeIn key={cert.id} delay={index * 0.1}>
              <Box
                p={7}
                borderRadius="28px"
                bg={cardBg}
                border="1px solid rgba(255,255,255,0.10)"
                boxShadow="0 18px 60px rgba(0,0,0,0.15)"
                transition="all 0.3s ease"
                _hover={{ transform: "translateY(-8px)" }}
              >
                <VStack align="start" spacing={4}>
                  <Tag colorScheme={cert.colorScheme} size="lg" borderRadius="full">
                    {cert.badge}
                  </Tag>

                  <Heading size="md">{cert.name}</Heading>

                  <Text color={muted}>
                    <strong>Issuer:</strong> {cert.issuer}
                  </Text>

                  <Text color={muted}>
                    <strong>Year:</strong> {cert.date}
                  </Text>

                  <HStack pt={2}>
                    <AnimatedButton
                      as="a"
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      size="sm"
                    >
                      View Credential
                    </AnimatedButton>
                  </HStack>
                </VStack>
              </Box>
            </MotionFadeIn>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default CertificationsSection;