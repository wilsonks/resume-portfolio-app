import React from "react";
import { Box, Container, SimpleGrid, Stat, StatLabel, StatNumber, useColorModeValue } from "@chakra-ui/react";
import MotionFadeIn from "../ui/MotionFadeIn";

const StatsSection = ({ stats }) => {
  const bg = useColorModeValue("whiteAlpha.700", "whiteAlpha.100");
  const border = useColorModeValue("rgba(15,23,42,0.08)", "rgba(255,255,255,0.08)");

  return (
    <Box pb={16}>
      <Container maxW="1200px">
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
          {stats.map((item, index) => (
            <MotionFadeIn key={index} delay={index * 0.1}>
              <Box p={6} bg={bg} border={`1px solid ${border}`} borderRadius="24px" boxShadow="xl">
                <Stat>
                  <StatNumber fontSize="3xl">{item.value}</StatNumber>
                  <StatLabel color="gray.400" mt={2}>
                    {item.label}
                  </StatLabel>
                </Stat>
              </Box>
            </MotionFadeIn>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default StatsSection;