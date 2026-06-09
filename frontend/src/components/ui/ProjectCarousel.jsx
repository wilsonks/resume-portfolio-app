import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AspectRatio,
  Box,
  HStack,
  IconButton,
  Image,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalOverlay,
  Text,
  useColorModeValue,
  useDisclosure,
  VStack
} from "@chakra-ui/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@chakra-ui/icons";
import { FaPlay } from "react-icons/fa";
import { AnimatePresence, motion } from "framer-motion";

const MotionBox = motion(Box);

const swipeConfidenceThreshold = 10000;
const swipePower = (offset, velocity) => Math.abs(offset) * velocity;

const ProjectCarousel = ({ media = [], title, autoPlay = true, interval = 4000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const videoRef = useRef(null);

  const controlBg = useColorModeValue("rgba(255,255,255,0.85)", "rgba(15,23,42,0.68)");
  const controlColor = useColorModeValue("gray.800", "white");
  const thumbBorder = useColorModeValue("rgba(15,23,42,0.12)", "rgba(255,255,255,0.12)");
  const captionBg = useColorModeValue("rgba(255,255,255,0.88)", "rgba(8,17,32,0.72)");

  const hasMultiple = media.length > 1;
  const currentItem = media[currentIndex];

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => {
      if (newDirection > 0) return prev === media.length - 1 ? 0 : prev + 1;
      return prev === 0 ? media.length - 1 : prev - 1;
    });
  };

  const goTo = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!autoPlay || !hasMultiple || isPaused || isOpen) return;
    if (currentItem?.type === "video") return;

    const timer = setInterval(() => paginate(1), interval);
    return () => clearInterval(timer);
  }, [autoPlay, hasMultiple, isPaused, isOpen, currentIndex, interval, currentItem]);

  useEffect(() => {
    if (!isOpen || !hasMultiple) return;

    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") paginate(1);
      if (e.key === "ArrowLeft") paginate(-1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, hasMultiple, currentIndex]);

  const slideVariants = useMemo(
    () => ({
      enter: (dir) => ({
        x: dir > 0 ? 80 : -80,
        opacity: 0,
        scale: 0.98
      }),
      center: {
        zIndex: 1,
        x: 0,
        opacity: 1,
        scale: 1
      },
      exit: (dir) => ({
        zIndex: 0,
        x: dir < 0 ? 80 : -80,
        opacity: 0,
        scale: 0.98
      })
    }),
    []
  );

  if (!media.length) return null;

  const renderMediaItem = (item, height = "240px", modal = false) => {
    if (item.type === "video") {
      return (
        <AspectRatio ratio={16 / 9} w="full" maxH={modal ? "70vh" : height}>
          <Box bg="black">
            <video
              ref={videoRef}
              controls
              poster={item.poster}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            >
              <source src={item.src} />
              Your browser does not support the video tag.
            </video>
          </Box>
        </AspectRatio>
      );
    }

    return (
      <Image
        src={item.src}
        alt={`${title} media ${currentIndex + 1}`}
        h={height}
        w="full"
        objectFit="cover"
        userSelect="none"
        draggable={false}
      />
    );
  };

  const renderCarouselMedia = (height = "240px", openable = true) => (
    <Box
      position="relative"
      overflow="hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      cursor={openable ? "zoom-in" : "default"}
      onClick={openable ? onOpen : undefined}
    >
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <MotionBox
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 260, damping: 24 },
            opacity: { duration: 0.25 }
          }}
          drag={hasMultiple && currentItem.type !== "video" ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            if (!hasMultiple || currentItem.type === "video") return;
            const swipe = swipePower(offset.x, velocity.x);
            if (swipe < -swipeConfidenceThreshold) paginate(1);
            else if (swipe > swipeConfidenceThreshold) paginate(-1);
          }}
          position="relative"
        >
          {renderMediaItem(currentItem, height, !openable)}
        </MotionBox>
      </AnimatePresence>

      {currentItem.caption && (
        <Box
          position="absolute"
          left="12px"
          right="12px"
          bottom="14px"
          bg={captionBg}
          color={useColorModeValue("gray.800", "white")}
          px={4}
          py={3}
          borderRadius="16px"
          backdropFilter="blur(10px)"
        >
          <Text fontSize="sm">{currentItem.caption}</Text>
        </Box>
      )}

      {currentItem.type === "video" && !isOpen && (
        <Box
          position="absolute"
          top="12px"
          right="12px"
          px={3}
          py={1.5}
          bg="blackAlpha.600"
          color="white"
          borderRadius="full"
          fontSize="xs"
          fontWeight="bold"
        >
          VIDEO
        </Box>
      )}

      {hasMultiple && (
        <>
          <IconButton
            icon={<ChevronLeftIcon boxSize={6} />}
            aria-label="Previous media"
            position="absolute"
            top="50%"
            left="12px"
            transform="translateY(-50%)"
            onClick={(e) => {
              e.stopPropagation();
              paginate(-1);
            }}
            borderRadius="full"
            bg={controlBg}
            color={controlColor}
            _hover={{ transform: "translateY(-50%) scale(1.05)" }}
          />

          <IconButton
            icon={<ChevronRightIcon boxSize={6} />}
            aria-label="Next media"
            position="absolute"
            top="50%"
            right="12px"
            transform="translateY(-50%)"
            onClick={(e) => {
              e.stopPropagation();
              paginate(1);
            }}
            borderRadius="full"
            bg={controlBg}
            color={controlColor}
            _hover={{ transform: "translateY(-50%) scale(1.05)" }}
          />

          <HStack
            position="absolute"
            bottom={currentItem.caption ? "76px" : "14px"}
            left="50%"
            transform="translateX(-50%)"
            spacing={2}
            bg="rgba(0,0,0,0.28)"
            px={3}
            py={2}
            borderRadius="full"
            backdropFilter="blur(8px)"
          >
            {media.map((_, index) => (
              <Box
                key={index}
                w={currentIndex === index ? "20px" : "8px"}
                h="8px"
                borderRadius="full"
                bg={currentIndex === index ? "cyan.300" : "whiteAlpha.700"}
                transition="all 0.25s ease"
                cursor="pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  goTo(index);
                }}
              />
            ))}
          </HStack>
        </>
      )}
    </Box>
  );

  return (
    <>
      <VStack spacing={3} align="stretch">
        {renderCarouselMedia("240px", true)}

        {hasMultiple && (
          <HStack px={3} pb={3} spacing={3} overflowX="auto">
            {media.map((item, index) => (
              <Box
                key={index}
                minW="72px"
                h="52px"
                borderRadius="12px"
                overflow="hidden"
                border={currentIndex === index ? "2px solid" : "1px solid"}
                borderColor={currentIndex === index ? "cyan.300" : thumbBorder}
                cursor="pointer"
                opacity={currentIndex === index ? 1 : 0.72}
                transition="all 0.2s ease"
                position="relative"
                onClick={() => goTo(index)}
              >
                {item.type === "video" ? (
                  <>
                    <Image
                      src={item.poster || item.src}
                      alt={`${title} video thumbnail ${index + 1}`}
                      w="full"
                      h="full"
                      objectFit="cover"
                    />
                    <Box
                      position="absolute"
                      inset="0"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      bg="blackAlpha.400"
                    >
                      <FaPlay color="white" size={14} />
                    </Box>
                  </>
                ) : (
                  <Image
                    src={item.src}
                    alt={`${title} thumbnail ${index + 1}`}
                    w="full"
                    h="full"
                    objectFit="cover"
                  />
                )}
              </Box>
            ))}
          </HStack>
        )}
      </VStack>

      <Modal isOpen={isOpen} onClose={onClose} size="6xl" isCentered>
        <ModalOverlay bg="blackAlpha.800" backdropFilter="blur(8px)" />
        <ModalContent bg="transparent" boxShadow="none">
          <ModalCloseButton color="white" zIndex={2} />
          <ModalBody p={0}>
            <Box borderRadius="24px" overflow="hidden">
              {renderCarouselMedia("70vh", false)}
            </Box>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};

export default ProjectCarousel;