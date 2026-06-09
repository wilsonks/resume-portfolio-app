import React from "react";
import {
  Box,
  Button,
  Container,
  Heading,
  HStack,
  SimpleGrid,
  Stack,
  Tag,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import MotionFadeIn from "../ui/MotionFadeIn";
import AnimatedButton from "../ui/AnimatedButton";
import ProjectCarousel from "../ui/ProjectCarousel";

const ProjectsSection = ({ projects }) => {
  const cardBg = useColorModeValue("whiteAlpha.800", "rgba(255,255,255,0.06)");
  const muted = useColorModeValue("gray.600", "gray.300");

  return (
    <Box id="projects" py={16}>
      <Container maxW="1200px">
        <MotionFadeIn>
          <Text color="cyan.300" mb={3} fontWeight="bold">
            Projects
          </Text>
          <Heading mb={8} fontSize={{ base: "3xl", md: "4xl" }}>
            Selected work with modern architecture and clean UI
          </Heading>
        </MotionFadeIn>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
          {projects.map((project, index) => (
            <MotionFadeIn key={project.id} delay={index * 0.1}>
              <Box
                overflow="hidden"
                borderRadius="28px"
                bg={cardBg}
                border="1px solid rgba(255,255,255,0.10)"
                boxShadow="0 18px 60px rgba(0,0,0,0.15)"
                transition="all 0.3s ease"
                _hover={{ transform: "translateY(-10px)" }}
              >
                <ProjectCarousel media={project.media} title={project.name} />

                <Stack spacing={4} p={6}>
                  <Text color="cyan.300" fontSize="sm" fontWeight="bold">
                    Featured Project
                  </Text>
                  <Heading size="md">{project.name}</Heading>
                  <Text color={muted} lineHeight="1.8">
                    {project.description}
                  </Text>

                  <HStack spacing={2} flexWrap="wrap">
                    {project.techStack.map((tech, techIndex) => (
                      <Tag key={techIndex} colorScheme="cyan" variant="subtle">
                        {tech}
                      </Tag>
                    ))}
                  </HStack>

                  <HStack pt={2}>
                    <Button
                      as="a"
                      href={project.githubUrl}
                      target="_blank"
                      variant="outline"
                      size="sm"
                    >
                      GitHub
                    </Button>
                    <AnimatedButton
                      as="a"
                      href={project.liveUrl}
                      target="_blank"
                      size="sm"
                    >
                      Live Demo
                    </AnimatedButton>
                  </HStack>
                </Stack>
              </Box>
            </MotionFadeIn>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default ProjectsSection;
