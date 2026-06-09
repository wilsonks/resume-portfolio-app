import React from "react";
import { Box, Container, Heading, Tag, Text, Wrap, WrapItem, useColorModeValue } from "@chakra-ui/react";
import MotionFadeIn from "../ui/MotionFadeIn";

const SkillsSection = ({ skills }) => {
  const tagBg = useColorModeValue("white", "whiteAlpha.100");

  return (
    <Box id="skills" py={16}>
      <Container maxW="1200px">
        <MotionFadeIn>
          <Text color="cyan.300" mb={3} fontWeight="bold">
            Skills
          </Text>
          <Heading mb={6} fontSize={{ base: "3xl", md: "4xl" }}>
            Tools I use to craft modern products
          </Heading>

          <Wrap spacing={4}>
            {skills.map((skill, index) => (
              <WrapItem key={index}>
                <Tag
                  size="lg"
                  px={5}
                  py={3}
                  borderRadius="full"
                  bg={tagBg}
                  border="1px solid rgba(255,255,255,0.08)"
                >
                  {skill}
                </Tag>
              </WrapItem>
            ))}
          </Wrap>
        </MotionFadeIn>
      </Container>
    </Box>
  );
};

export default SkillsSection;