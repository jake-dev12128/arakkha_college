import { useEffect, useState } from "react";

import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  Button,
  Spinner,
  Flex,
  Link,
} from "@chakra-ui/react";

import {
  FaArrowLeft,
  FaEnvelope,
  FaGlobe,
  FaLinkedin,
  FaGraduationCap,
  FaBuilding,
} from "react-icons/fa";

import {
  Link as RouterLink,
  useParams,
} from "react-router-dom";

import DOMPurify from "dompurify";

import PageHero from "../../components/common/PageHero.jsx";

import { facultyMemberService } from "../../services/facultyMember.service.js";

// ==================================================
// SAFE EXTERNAL URL
// ==================================================

const safeExternalUrl = (value) => {
  if (!value) return null;

  try {
    const url = new URL(value);

    return ["https:", "http:"].includes(url.protocol)
      ? url.href
      : null;
  } catch {
    return null;
  }
};

// ==================================================
// FACULTY & STAFF DETAIL
// ==================================================

export default function FacultyStaffDetail() {
  const { id } = useParams();

  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==================================================
  // LOAD FACULTY DETAILS
  // ==================================================

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    setLoading(true);
    setError("");
    setMember(null);

    async function loadDetails() {
      try {
        const data = await facultyMemberService.getPublicById(id, {
          signal: controller.signal,
        });

        if (active) {
          setMember(data.member || null);
        }
      } catch (err) {
        if (active && !controller.signal.aborted) {
          setError(
            err?.response?.status === 404
              ? "This faculty profile is not available."
              : "Unable to load faculty details.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadDetails();

    return () => {
      active = false;
      controller.abort();
    };
  }, [id]);

  // ==================================================
  // VALIDATED EXTERNAL LINKS
  // ==================================================

  const linkedin = safeExternalUrl(member?.linkedinUrl);
  const website = safeExternalUrl(member?.websiteUrl);

  // ==================================================
  // CONTACT LINK STYLES
  // ==================================================

  const contactLinkStyles = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    px: 4,
    py: 2.5,
    minH: "44px",
    borderWidth: "1px",
    borderColor: "var(--public-border)",
    borderRadius: "lg",
    bg: "var(--public-surface-alt)",
    color: "var(--public-accent)",
    fontSize: "sm",
    fontWeight: "semibold",
    textDecoration: "none",
    transition: "all 0.2s ease",

    _hover: {
      borderColor: "var(--public-accent)",
      textDecoration: "none",
    },

    _focusVisible: {
      outline: "2px solid",
      outlineColor: "var(--public-accent)",
      outlineOffset: "3px",
    },
  };

  // ==================================================
  // RENDER
  // ==================================================

  return (
    <>
      {/* PAGE HERO */}

      <PageHero
        title="Faculty Profile"
        description="Learn more about our academic and administrative team."
      />

      {/* MAIN SECTION */}

      <Box
        bg="var(--public-bg)"
        color="var(--public-text)"
        minH="65vh"
        py={{ base: 10, md: 16 }}
      >
        <Container maxW="1100px">

          {/* BACK NAVIGATION */}

          <Button
            as={RouterLink}
            to="/faculties-staff"
            variant="ghost"
            color="var(--public-accent)"
            mb={8}
            px={3}
            minH="44px"
            h="auto"
            whiteSpace="normal"
            textAlign="left"
            _hover={{
              bg: "var(--public-surface-alt)",
            }}
            _focusVisible={{
              outline: "2px solid",
              outlineColor: "var(--public-accent)",
              outlineOffset: "3px",
            }}
          >
            <FaArrowLeft />

            Back to Faculties & Staff
          </Button>

          {/* LOADING STATE */}

          {loading && (
            <Flex justify="center" py={16}>
              <Spinner
                size="lg"
                color="var(--public-accent)"
              />
            </Flex>
          )}

          {/* ERROR / NOT FOUND STATE */}

          {!loading && (error || !member) && (
            <Box
              bg="var(--public-surface)"
              color="var(--public-text)"
              borderWidth="1px"
              borderColor="var(--public-border)"
              p={{ base: 6, md: 10 }}
              borderRadius="2xl"
              textAlign="center"
            >
              <Heading
                size="lg"
                color="var(--public-text)"
              >
                Profile Unavailable
              </Heading>

              <Text
                mt={3}
                color="var(--public-muted)"
              >
                {error || "Faculty profile not found."}
              </Text>
            </Box>
          )}

          {/* FACULTY PROFILE */}

          {!loading && member && (
            <Box
              bg="var(--public-surface)"
              color="var(--public-text)"
              borderWidth="1px"
              borderColor="var(--public-border)"
              borderRadius="2xl"
              overflow="hidden"
              shadow="sm"
            >

              {/* TOP ACCENT BORDER */}

              <Box
                h="5px"
                w="100%"
                bg="var(--public-accent)"
              />

              {/* PROFILE HEADER */}

              <Box
                p={{ base: 6, md: 10 }}
                bg="var(--public-surface)"
              >
                <Flex
                  direction={{
                    base: "column",
                    sm: "row",
                  }}
                  align="start"
                  gap={{
                    base: 5,
                    md: 6,
                  }}
                >

                  {/* ACADEMIC ICON */}

                  <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    w={{
                      base: "64px",
                      md: "80px",
                    }}
                    h={{
                      base: "64px",
                      md: "80px",
                    }}
                    flexShrink={0}
                    borderRadius="2xl"
                    bg="var(--public-surface-alt)"
                    color="var(--public-accent)"
                    aria-hidden="true"
                  >
                    <FaGraduationCap size={34} />
                  </Box>

                  {/* PROFILE INFORMATION */}

                  <VStack
                    align="stretch"
                    gap={3}
                    flex="1"
                    minW={0}
                  >
                    <Text
                      color="var(--public-accent)"
                      fontSize="sm"
                      fontWeight="bold"
                      letterSpacing="wide"
                      textTransform="uppercase"
                    >
                      Faculty & Staff
                    </Text>

                    {/* FACULTY NAME */}

                    <Heading
                      as="h2"
                      size={{
                        base: "2xl",
                        md: "3xl",
                      }}
                      color="var(--public-text)"
                      lineHeight="1.4"
                      overflowWrap="anywhere"
                    >
                      {member.name}
                    </Heading>

                    {/* POSITION */}

                    <Box>
                      <Box
                        display="inline-flex"
                        maxW="100%"
                        px={4}
                        py={2}
                        borderRadius="lg"
                        bg="var(--public-surface-alt)"
                        color="var(--public-accent)"
                        fontSize={{
                          base: "sm",
                          md: "md",
                        }}
                        fontWeight="semibold"
                        lineHeight="1.6"
                        overflowWrap="anywhere"
                      >
                        {member.position}
                      </Box>
                    </Box>

                    {/* DEPARTMENT */}

                    {member.department && (
                      <HStack
                        align="start"
                        gap={3}
                        color="var(--public-muted)"
                      >
                        <Box
                          flexShrink={0}
                          pt="4px"
                          color="var(--public-accent)"
                          aria-hidden="true"
                        >
                          <FaBuilding size={16} />
                        </Box>

                        <Text
                          fontSize={{
                            base: "sm",
                            md: "md",
                          }}
                          fontWeight="medium"
                          lineHeight="1.7"
                          overflowWrap="anywhere"
                        >
                          {member.department}
                        </Text>
                      </HStack>
                    )}
                  </VStack>
                </Flex>
              </Box>

              {/* BIOGRAPHY AND CONTACT INFORMATION */}

              {(member.bio ||
                member.email ||
                linkedin ||
                website) && (
                <Box
                  px={{ base: 6, md: 10 }}
                  pb={{ base: 6, md: 10 }}
                >
                  <VStack
                    align="stretch"
                    gap={6}
                    borderTopWidth="1px"
                    borderColor="var(--public-border)"
                    pt={{ base: 6, md: 8 }}
                  >

                    {/* PROFESSIONAL BIOGRAPHY */}

                    {member.bio && (
                      <Box>
                        <Heading
                          as="h3"
                          size="lg"
                          color="var(--public-text)"
                          mb={4}
                        >
                          Professional Biography
                        </Heading>

                        <Text
                          color="var(--public-text)"
                          fontSize={{
                            base: "sm",
                            md: "md",
                          }}
                          lineHeight="1.9"
                          whiteSpace="pre-wrap"
                          overflowWrap="anywhere"
                        >
                          {member.bio}
                        </Text>
                      </Box>
                    )}

                    {/* CONTACT LINKS */}

                    {(member.email ||
                      linkedin ||
                      website) && (
                      <Flex
                        align="center"
                        gap={3}
                        flexWrap="wrap"
                      >

                        {/* EMAIL */}

                        {member.email && (
                          <Link
                            href={`mailto:${member.email}`}
                            {...contactLinkStyles}
                          >
                            <FaEnvelope
                              size={16}
                              aria-hidden="true"
                            />

                            Email
                          </Link>
                        )}

                        {/* LINKEDIN */}

                        {linkedin && (
                          <Link
                            href={linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            {...contactLinkStyles}
                          >
                            <FaLinkedin
                              size={16}
                              aria-hidden="true"
                            />

                            LinkedIn
                          </Link>
                        )}

                        {/* WEBSITE */}

                        {website && (
                          <Link
                            href={website}
                            target="_blank"
                            rel="noopener noreferrer"
                            {...contactLinkStyles}
                          >
                            <FaGlobe
                              size={16}
                              aria-hidden="true"
                            />

                            Website
                          </Link>
                        )}
                      </Flex>
                    )}
                  </VStack>
                </Box>
              )}

              {/* FULL PROFILE DESCRIPTION */}

              {member.description && (
                <Box
                  px={{ base: 6, md: 10 }}
                  pb={{ base: 8, md: 12 }}
                >
                  <Box
                    borderTopWidth="1px"
                    borderColor="var(--public-border)"
                    pt={{ base: 6, md: 8 }}
                  >
                    <Heading
                      as="h3"
                      size="lg"
                      color="var(--public-text)"
                      mb={5}
                      overflowWrap="anywhere"
                    >
                      About {member.name}
                    </Heading>

                    <Box
                      color="var(--public-text)"
                      lineHeight="1.9"
                      overflowWrap="anywhere"
                      css={{
                        "& p": {
                          marginBottom: "1rem",
                        },

                        "& h2, & h3": {
                          fontWeight: "bold",
                          marginTop: "1.5rem",
                          marginBottom: "0.75rem",
                        },

                        "& ul": {
                          listStyleType: "disc",
                          paddingLeft: "1.5rem",
                        },

                        "& ol": {
                          listStyleType: "decimal",
                          paddingLeft: "1.5rem",
                        },

                        "& a": {
                          color: "var(--public-accent)",
                          textDecoration: "underline",
                        },

                        "& img": {
                          maxWidth: "100%",
                          height: "auto",
                        },
                      }}
                      dangerouslySetInnerHTML={{
                        __html: DOMPurify.sanitize(
                          member.description,
                        ),
                      }}
                    />
                  </Box>
                </Box>
              )}
            </Box>
          )}
        </Container>
      </Box>
    </>
  );
}