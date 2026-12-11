import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Image,
  Spinner,
  Text,
  VStack,
} from "@chakra-ui/react";

import {
  FiDownload,
  FiMaximize2,
  FiMinus,
  FiPlus,
  FiRefreshCw,
} from "react-icons/fi";

import PageHero from "../../components/common/PageHero.jsx";
import organizationChartService from "../../services/organizationChart.service.js";

// ==========================================
// CONSTANTS
// ==========================================

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.25;

const CHART_MAX_WIDTH = 850;

// ==========================================
// HELPERS
// ==========================================

const clampZoom = (value) =>
  Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));

const formatDate = (value) => {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

// ==========================================
// IMAGE DELIVERY HELPER
// ==========================================

const getChartImageUrl = (chart) => {
  if (!chart) return "";

  return (
    chart.imageDeliveryUrl ||
    chart.imageUrl ||
    ""
  );
};

// ==========================================
// INLINE CONTROL STYLES
// ==========================================

const controlButtonStyles = {
  size: "sm",
  variant: "ghost",
  color: "var(--public-text)",
  bg: "transparent",
  borderRadius: "md",
  fontWeight: "medium",
  flexShrink: 0,
  gap: 2,

  transition: "all 0.2s ease",

  _hover: {
    bg: "var(--public-surface-alt)",
    color: "var(--public-accent)",
  },

  _focusVisible: {
    outline: "2px solid",
    outlineColor: "var(--public-accent)",
    outlineOffset: "2px",
  },

  _disabled: {
    opacity: 0.4,
    cursor: "not-allowed",
  },
};

// ==========================================
// PUBLIC ORGANIZATION CHART
// ==========================================

export default function OrganizationChart() {
  const [chart, setChart] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [unpublished, setUnpublished] =
    useState(false);

  const [zoom, setZoom] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);

  const imageDisplayUrl = getChartImageUrl(chart);

  // ========================================
  // LOAD PUBLISHED CHART
  // ========================================

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    const loadChart = async () => {
      setLoading(true);
      setError("");
      setUnpublished(false);

      try {
        const data =
          await organizationChartService.getPublic({
            signal: controller.signal,
          });

        if (!active) return;

        if (!getChartImageUrl(data)) {
          setChart(null);
          setUnpublished(true);
          return;
        }

        setChart(data);
        setZoom(1);
      } catch (err) {
        if (!active || controller.signal.aborted) {
          return;
        }

        setChart(null);

        const status = err?.response?.status;
        const code = err?.response?.data?.code;

        if (
          status === 404 &&
          code === "ORGANIZATION_CHART_NOT_PUBLISHED"
        ) {
          setUnpublished(true);
        } else {
          setError(
            "Unable to load the Organization Chart. Please try again."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadChart();

    return () => {
      active = false;
      controller.abort();
    };
  }, [reloadKey]);

  // ========================================
  // ZOOM CONTROLS
  // ========================================

  const zoomIn = () => {
    setZoom((current) =>
      clampZoom(current + ZOOM_STEP)
    );
  };

  const zoomOut = () => {
    setZoom((current) =>
      clampZoom(current - ZOOM_STEP)
    );
  };

  const resetZoom = () => {
    setZoom(1);
  };

  // ========================================
  // OPEN FULL IMAGE
  // ========================================

  const openFullImage = () => {
    if (!imageDisplayUrl) return;

    window.open(
      imageDisplayUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // ========================================
  // SAVE IMAGE
  // ========================================

  const downloadImage = () => {
    if (!imageDisplayUrl) return;

    // Preserve existing cross-origin image
    // saving behavior.

    window.open(
      imageDisplayUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // ========================================
  // RELOAD
  // ========================================

  const handleRetry = () => {
    setReloadKey((current) => current + 1);
  };

  // ========================================
  // RENDER
  // ========================================

  return (
    <>
      {/* ======================================
          PAGE HERO
      ====================================== */}

      <PageHero
        title="Organization Chart"
        description="Explore the organizational structure of ACC Computer College."
      />

      {/* ======================================
          MAIN CONTENT SECTION
      ====================================== */}

      <Box
        as="section"
        width="100%"
        minW="0"
        bg="var(--public-bg)"
        color="var(--public-text)"
        py={{ base: 6, md: 10 }}
      >
        <Container
          maxW="1280px"
          width="100%"
          minW="0"
          px={{ base: 4, md: 6, lg: 8 }}
        >
          {/* ==================================
              LOADING
          ================================== */}

          {loading && (
            <Flex
              minH="340px"
              align="center"
              justify="center"
              direction="column"
              gap="4"
            >
              <Spinner
                size="lg"
                color="var(--public-accent)"
              />

              <Text
                color="var(--public-muted)"
                fontSize="sm"
              >
                Loading Organization Chart...
              </Text>
            </Flex>
          )}

          {/* ==================================
              UNPUBLISHED
          ================================== */}

          {!loading && unpublished && (
            <Box
              py={{ base: 12, md: 20 }}
              px={{ base: 2, md: 6 }}
              textAlign="center"
            >
              <VStack gap="4">
                <Heading
                  size="lg"
                  color="var(--public-text)"
                >
                  Organization Chart Coming Soon
                </Heading>

                <Text
                  color="var(--public-muted)"
                  maxW="560px"
                  lineHeight="1.8"
                >
                  The official organizational structure
                  has not been published yet.
                  Please check back later.
                </Text>

                <Button
                  onClick={handleRetry}
                  colorPalette="blue"
                  variant="outline"
                >
                  <FiRefreshCw />
                  Check Again
                </Button>
              </VStack>
            </Box>
          )}

          {/* ==================================
              ERROR
          ================================== */}

          {!loading && error && (
            <Box
              py={{ base: 12, md: 20 }}
              textAlign="center"
              role="alert"
            >
              <VStack gap="4">
                <Text color="red.500">
                  {error}
                </Text>

                <Button
                  onClick={handleRetry}
                  colorPalette="blue"
                  variant="outline"
                >
                  <FiRefreshCw />
                  Try Again
                </Button>
              </VStack>
            </Box>
          )}

          {/* ==================================
              PUBLISHED ORGANIZATION CHART
          ================================== */}

          {!loading && !error && chart && (
            <Box
              as="article"
              width="100%"
              minW="0"
            >
              <VStack
                align="stretch"
                gap={6}
                width="100%"
                minW="0"
              >
                {/* ==================================
                    CENTERED TITLE AND DESCRIPTION
                ================================== */}

                <VStack
                  as="header"
                  width="100%"
                  minW="0"
                  align="center"
                  textAlign="center"
                  gap={{ base: 3, md: 4 }}
                  pt={{ base: 2, md: 4 }}
                  pb={{ base: 2, md: 4 }}
                >
                  {/* PUBLISHED TITLE */}

                  <Heading
                    as="h2"
                    fontSize={{
                      base: "24px",
                      sm: "28px",
                      md: "32px",
                      lg: "36px",
                    }}
                    color="var(--public-text)"
                    fontWeight="700"
                    letterSpacing="-0.025em"
                    lineHeight="1.3"
                    overflowWrap="anywhere"
                    textAlign="center"
                  >
                    {chart.title ||
                      "Arakkha Computer College Organization Chart"}
                  </Heading>

                  {/* HEADING ACCENT LINE */}

                  <Box
                    width="48px"
                    height="3px"
                    borderRadius="full"
                    bg="var(--public-accent)"
                    aria-hidden="true"
                  />

                  {/* PUBLISHED DESCRIPTION */}

                  {chart.description && (
                    <Text
                      maxW="800px"
                      width="100%"
                      mx="auto"
                      color="var(--public-muted)"
                      fontSize={{
                        base: "sm",
                        md: "md",
                      }}
                      lineHeight="1.9"
                      whiteSpace="pre-wrap"
                      overflowWrap="anywhere"
                      textAlign="center"
                    >
                      {chart.description}
                    </Text>
                  )}
                </VStack>

                {/* ==================================
                    CARD-FREE ORGANIZATION CHART
                ================================== */}

                <Box
                  as="figure"
                  width="100%"
                  minW="0"
                  m={0}
                  py={{ base: 2, md: 3 }}
                >
                  {/* ==================================
                      SCROLLABLE CHART IMAGE
                  ================================== */}

                  <Box
                    width="100%"
                    maxW={`${CHART_MAX_WIDTH}px`}
                    minW="0"
                    mx="auto"
                    overflow="auto"
                    maxH={
                      zoom > 1
                        ? "80vh"
                        : undefined
                    }
                    tabIndex={
                      zoom > 1 ? 0 : undefined
                    }
                    role="region"
                    aria-label="Organization chart image"
                    _focusVisible={{
                      outline: "2px solid",
                      outlineColor:
                        "var(--public-accent)",
                      outlineOffset: "2px",
                    }}
                  >
                    <Box
                      width={`${zoom * 100}%`}
                      maxW="none"
                      minW="0"
                      mx="auto"
                      transition="width 0.2s ease"
                    >
                      <Image
                        src={imageDisplayUrl}
                        alt={
                          chart.title ||
                          "ACC Computer College Organization Chart"
                        }
                        display="block"
                        width="100%"
                        height="auto"
                        objectFit="contain"
                        loading="lazy"
                      />
                    </Box>
                  </Box>

                  {/* ==================================
                      MINIMAL INLINE CONTROLS
                  ================================== */}

                  <Box
                    as="figcaption"
                    width="100%"
                    mt={{ base: 4, md: 5 }}
                  >
                    <Flex
                      role="group"
                      aria-label="Organization chart controls"
                      direction={{
                        base: "column",
                        sm: "row",
                      }}
                      align="center"
                      justify="center"
                      flexWrap="wrap"
                      gap={{
                        base: 2,
                        md: 3,
                      }}
                    >
                      {/* ==========================
                          ZOOM CONTROLS
                      ========================== */}

                      <Flex
                        align="center"
                        justify="center"
                        gap={1}
                        flexWrap="wrap"
                      >
                        {/* ZOOM OUT */}

                        <Button
                          {...controlButtonStyles}
                          onClick={zoomOut}
                          disabled={zoom <= MIN_ZOOM}
                          aria-label="Zoom out"
                          title="Zoom out"
                          minW="36px"
                          px={2}
                        >
                          <FiMinus size={17} />
                        </Button>

                        {/* ZOOM PERCENTAGE */}

                        <Text
                          minW="52px"
                          textAlign="center"
                          fontSize="sm"
                          fontWeight="medium"
                          color="var(--public-text)"
                          fontVariantNumeric="tabular-nums"
                          aria-live="polite"
                        >
                          {Math.round(zoom * 100)}%
                        </Text>

                        {/* ZOOM IN */}

                        <Button
                          {...controlButtonStyles}
                          onClick={zoomIn}
                          disabled={zoom >= MAX_ZOOM}
                          aria-label="Zoom in"
                          title="Zoom in"
                          minW="36px"
                          px={2}
                        >
                          <FiPlus size={17} />
                        </Button>

                        {/* RESET ZOOM */}

                        <Button
                          {...controlButtonStyles}
                          onClick={resetZoom}
                          aria-label="Reset zoom"
                          title="Reset zoom"
                          px={3}
                        >
                          <FiRefreshCw size={14} />

                          Reset
                        </Button>
                      </Flex>

                      {/* ==========================
                          CONTROL SEPARATOR
                      ========================== */}

                      <Box
                        display={{
                          base: "none",
                          md: "block",
                        }}
                        width="1px"
                        height="22px"
                        bg="var(--public-border)"
                        aria-hidden="true"
                      />

                      {/* ==========================
                          IMAGE ACTIONS
                      ========================== */}

                      <Flex
                        align="center"
                        justify="center"
                        gap={2}
                        flexWrap="wrap"
                      >
                        {/* VIEW IMAGE */}

                        <Button
                          {...controlButtonStyles}
                          onClick={openFullImage}
                          title="View original image"
                          color="var(--public-accent)"
                          px={3}
                        >
                          <FiMaximize2 size={15} />

                          View Image
                        </Button>

                        {/* SAVE IMAGE */}

                        <Button
                          {...controlButtonStyles}
                          onClick={downloadImage}
                          title="Open image to save"
                          color="var(--public-accent)"
                          px={3}
                        >
                          <FiDownload size={15} />

                          Save Image
                        </Button>
                      </Flex>
                    </Flex>
                  </Box>
                </Box>

                {/* ==================================
                    PUBLISHED INFORMATION
                ================================== */}

                {chart.publishedAt && (
                  <Box
                    as="footer"
                    width="100%"
                    pt={4}
                    borderTopWidth="1px"
                    borderColor="var(--public-border)"
                  >
                    <Text
                      fontSize="xs"
                      color="var(--public-muted)"
                      textAlign="left"
                    >
                      Published:{" "}
                      {formatDate(chart.publishedAt)}
                    </Text>
                  </Box>
                )}
              </VStack>
            </Box>
          )}
        </Container>
      </Box>
    </>
  );
}