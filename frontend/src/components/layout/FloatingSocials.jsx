import React from "react";
import { Box, IconButton, Tooltip, VStack, useColorModeValue } from "@chakra-ui/react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const iconMap = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Email: FaEnvelope
};

const FloatingSocials = ({ socials }) => {
  const bg = useColorModeValue("whiteAlpha.800", "whiteAlpha.200");

  return (
    <Box
      position="fixed"
      left="24px"
      top="50%"
      transform="translateY(-50%)"
      zIndex="900"
      display={{ base: "none", lg: "block" }}
    >
      <VStack spacing={3}>
        {socials.map((social) => {
          const Icon = iconMap[social.label];
          return (
            <Tooltip key={social.label} label={social.label} placement="right">
              <IconButton
                as="a"
                href={social.url}
                target="_blank"
                rel="noreferrer"
                icon={<Icon />}
                aria-label={social.label}
                borderRadius="full"
                bg={bg}
                backdropFilter="blur(10px)"
                _hover={{ transform: "translateY(-2px)", color: "cyan.300" }}
              />
            </Tooltip>
          );
        })}
      </VStack>
    </Box>
  );
};

export default FloatingSocials;