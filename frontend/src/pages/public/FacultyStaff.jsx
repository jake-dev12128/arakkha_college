import { useEffect, useState } from "react";

import {
  Box,
  Container,
  Heading,
  SimpleGrid,
  Text,
  VStack,
  HStack,
  Spinner,
} from "@chakra-ui/react";

import {
  FaGraduationCap,
  FaBuilding,
  FaArrowRight,
} from "react-icons/fa";

import { Link as RouterLink } from "react-router-dom";

import PageHero from "../../components/common/PageHero.jsx";

import { facultyMemberService } from "../../services/facultyMember.service.js";

// ==================================================
// FACULTIES & STAFF
// ==================================================

export default function FacultyStaff() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==================================================
  // LOAD PUBLIC FACULTY MEMBERS
  // ==================================================

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function loadFaculty() {
      try {
        const data = await facultyMemberService.getPublic({
          signal: controller.signal,
        });

        if (active) {
          setMembers(data.members || []);
        }
      } catch (err) {
        if (active && !controller.signal.aborted) {
          setError("Unable to load faculty profiles.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadFaculty();

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  // ==================================================
  // RENDER
  // ==================================================

  return (
    <>
      {/* PAGE HERO */}

      <PageHero
        title="Faculties & Staff"
        description="Meet the academic and administrative team dedicated to excellence at ACC."
      />

      {/* MAIN SECTION */}

      <Box
        bg="var(--public-bg)"
        color="var(--public-text)"
        py={{ base: 10, md: 16 }}
      >
        <Container maxW="1280px">

          {/* SECTION HEADER */}

          <VStack
            gap={3}
            mb={{ base: 8, md: 10 }}
            textAlign="center"
          >
            <Text
              color="var(--public-accent)"
              fontWeight="bold"
              fontSize="sm"
              letterSpacing="widest"
              textTransform="uppercase"
            >
              Our People
            </Text>

            <Heading
              size={{ base: "xl", md: "2xl" }}
              color="var(--public-text)"
            >
              Meet Our Professional Team
            </Heading>

            <Text
              color="var(--public-muted)"
              maxW="650px"
              lineHeight="1.8"
            >
              Our dedicated educators and staff work together to provide quality
              education, practical knowledge and a supportive learning
              environment.
            </Text>
          </VStack>

          {/* LOADING STATE */}

          {loading && (
            <HStack justify="center" py={12}>
              <Spinner
                color="var(--public-accent)"
                size="lg"
              />

              <Text color="var(--public-muted)">
                Loading faculty...
              </Text>
            </HStack>
          )}

          {/* ERROR STATE */}

          {error && (
            <Text
              textAlign="center"
              color="red.600"
              py={8}
            >
              {error}
            </Text>
          )}

          {/* EMPTY STATE */}

          {!loading && !error && members.length === 0 && (
            <Text
              textAlign="center"
              color="var(--public-muted)"
              py={10}
            >
              No faculty profiles are currently available.
            </Text>
          )}

          {/* FACULTY DIRECTORY */}

          {!loading && !error && (
            <SimpleGrid
              columns={{
                base: 1,
                md: 2,
                lg: 3,
              }}
              gap={{
                base: 4,
                md: 6,
              }}
              alignItems="stretch"
            >
              {members.map((person) => (
                <Box
                  key={person._id}
                  as={RouterLink}
                  to={`/faculties-staff/${person._id}`}
                  display="flex"
                  flexDirection="column"
                  h="100%"
                  minW={0}
                  bg="var(--public-surface)"
                  color="var(--public-text)"
                  border="1px solid"
                  borderColor="var(--public-border)"
                  borderRadius="2xl"
                  overflow="hidden"
                  textDecoration="none"
                  transition="all 0.2s ease"
                  _hover={{
                    borderColor: "var(--public-accent)",
                    shadow: "lg",
                    transform: "translateY(-4px)",
                  }}
                  _focusVisible={{
                    outline: "3px solid",
                    outlineColor: "var(--public-accent)",
                    outlineOffset: "3px",
                  }}
                >

                  {/* TOP ACCENT BORDER */}

                  <Box
                    h="4px"
                    w="100%"
                    flexShrink={0}
                    bg="var(--public-accent)"
                  />

                  {/* CARD CONTENT */}

                  <VStack
                    align="stretch"
                    gap={4}
                    p={{
                      base: 5,
                      md: 6,
                    }}
                    flex="1"
                    minW={0}
                  >

                    {/* ACADEMIC ICON */}

                    <Box
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      w="48px"
                      h="48px"
                      flexShrink={0}
                      borderRadius="xl"
                      bg="var(--public-surface-alt)"
                      color="var(--public-accent)"
                      aria-hidden="true"
                    >
                      <FaGraduationCap size={24} />
                    </Box>

                    {/* NAME AND POSITION */}

                    <Box minW={0}>
                      <Heading
                        size="lg"
                        color="var(--public-text)"
                        lineHeight="1.5"
                        overflowWrap="anywhere"
                        mb={3}
                      >
                        {person.name}
                      </Heading>

                      <Box
                        display="inline-flex"
                        maxW="100%"
                        px={3}
                        py={1.5}
                        borderRadius="lg"
                        bg="var(--public-surface-alt)"
                        color="var(--public-accent)"
                        fontSize="sm"
                        fontWeight="semibold"
                        lineHeight="1.6"
                        overflowWrap="anywhere"
                      >
                        {person.position}
                      </Box>
                    </Box>

                    {/* DEPARTMENT */}

                    {person.department && (
                      <HStack
                        align="start"
                        gap={3}
                        color="var(--public-muted)"
                      >
                        <Box
                          flexShrink={0}
                          pt="3px"
                          color="var(--public-accent)"
                          aria-hidden="true"
                        >
                          <FaBuilding size={15} />
                        </Box>

                        <Text
                          fontSize="sm"
                          fontWeight="medium"
                          lineHeight="1.6"
                          overflowWrap="anywhere"
                        >
                          {person.department}
                        </Text>
                      </HStack>
                    )}

                    {/* SHORT BIOGRAPHY */}

                    {person.bio && (
                      <Text
                        color="var(--public-muted)"
                        fontSize="sm"
                        lineHeight="1.8"
                        lineClamp={3}
                        overflowWrap="anywhere"
                      >
                        {person.bio}
                      </Text>
                    )}

                    {/* VIEW PROFILE */}

                    <Box
                      mt="auto"
                      pt={3}
                    >
                      <HStack
                        justify="space-between"
                        align="center"
                        borderTopWidth="1px"
                        borderColor="var(--public-border)"
                        pt={4}
                        color="var(--public-accent)"
                      >
                        <Text
                          fontSize="sm"
                          fontWeight="semibold"
                        >
                          View Profile
                        </Text>

                        <Box
                          flexShrink={0}
                          aria-hidden="true"
                        >
                          <FaArrowRight size={14} />
                        </Box>
                      </HStack>
                    </Box>

                  </VStack>
                </Box>
              ))}
            </SimpleGrid>
          )}
        </Container>
      </Box>
    </>
  );
}