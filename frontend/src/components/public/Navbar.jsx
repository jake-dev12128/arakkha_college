import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Container,
  Flex,
  HStack,
  IconButton,
  Link,
  Menu,
  Text,
  VStack,
} from "@chakra-ui/react";

import {
  Link as RouterLink,
  NavLink,
  useLocation,
} from "react-router-dom";

import {
  MdDarkMode,
  MdOutlineLightMode,
  MdMenu,
  MdClose,
  MdKeyboardArrowDown,
} from "react-icons/md";

import { useThemeMode } from "../../context/ThemeContext.jsx";

// ==================================================
// NAVIGATION CONFIGURATION
// ==================================================

const mainLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },

  // { label: "Collaboration", to: "/collaboration" },

  { label: "News", to: "/news" },
  { label: "Programs", to: "/programs" },
  { label: "Contact", to: "/contact" },
];

const admissionLinks = [
  {
    label: "Entrance Information",
    to: "/academic/entrance-information",
  },

  // {
  //   label: "Entrance Student Lists",
  //   to: "/academic/entrance-students",
  // },
];

const staffLinks = [
  {
    label: "Organization Chart",
    to: "/organization-chart",
  },
  {
    label: "Faculties & Staff",
    to: "/faculties-staff",
  },
];

// ==================================================
// RESPONSIVE BREAKPOINT
// ==================================================

// 1200px and above:
// Single-row desktop navigation.
//
// Below 1200px:
// Compact header with hamburger navigation.

const desktopOnly = {
  display: "none",

  "@media (min-width: 1200px)": {
    display: "flex",
  },
};

const mobileOnly = {
  display: "flex",

  "@media (min-width: 1200px)": {
    display: "none",
  },
};

// ==================================================
// RESPONSIVE NAVIGATION TYPOGRAPHY
// ==================================================

const compactNavigation = {
  "--acc-nav-font-size": "14px",
  "--acc-nav-padding": "6px",

  gap: "0px",

  "@media (min-width: 1280px)": {
    "--acc-nav-font-size": "15px",
    "--acc-nav-padding": "8px",

    gap: "1px",
  },

  "@media (min-width: 1440px)": {
    "--acc-nav-font-size": "15px",
    "--acc-nav-padding": "10px",

    gap: "3px",
  },

  "@media (min-width: 1600px)": {
    "--acc-nav-font-size": "16px",
    "--acc-nav-padding": "12px",

    gap: "4px",
  },
};

// ==================================================
// ROUTE HELPERS
// ==================================================

const normalizePath = (path = "/") => {
  if (!path || path === "/") {
    return "/";
  }

  return path.replace(/\/+$/, "") || "/";
};

const matchesRoute = (pathname, route) => {
  const current = normalizePath(pathname);
  const target = normalizePath(route);

  if (target === "/") {
    return current === "/";
  }

  return (
    current === target ||
    current.startsWith(`${target}/`)
  );
};

const isProgramsRoute = (pathname) =>
  matchesRoute(pathname, "/programs") ||
  matchesRoute(pathname, "/academic/courses");

// const isAdmissionRoute = (pathname) =>
//   [
//     ...admissionLinks.map((link) => link.to),
//     "/academic/entrance-list",
//   ].some((route) => matchesRoute(pathname, route));

const isStaffRoute = (pathname) =>
  staffLinks.some((link) =>
    matchesRoute(pathname, link.to)
  );

// ==================================================
// THEME COLORS
// ==================================================

const getColors = (isDark) => ({
  navbar: isDark ? "#172C49" : "#FFFFFF",
  surface: isDark ? "#223954" : "#FFFFFF",

  text: isDark ? "#DCE8F7" : "#475569",
  heading: isDark ? "#FFFFFF" : "#172B45",
  muted: isDark ? "#B9CBE0" : "#64748B",

  accent: isDark ? "#93C5FD" : "#2563EB",

  activeBg: isDark ? "#294360" : "#EFF6FF",
  hoverBg: isDark ? "#294360" : "#F1F5F9",

  border: isDark ? "#405772" : "#E2E8F0",
});

// ==================================================
// NAVIGATION ITEM
// ==================================================

function NavItem({
  to,
  children,
  isDark,
  activeOverride,
  onClick,
  mobile = false,
}) {
  const colors = getColors(isDark);

  return (
    <NavLink
      className={
        mobile
          ? "acc-mobile-nav-link"
          : "acc-nav-link"
      }
      to={to}
      end={to === "/"}
      onClick={onClick}
      style={({ isActive }) => {
        const active =
          activeOverride !== undefined
            ? activeOverride
            : isActive;

        return {
          display: "flex",
          alignItems: "center",

          justifyContent: mobile
            ? "flex-start"
            : "center",

          position: "relative",
          flexShrink: 0,

          width: mobile ? "100%" : "auto",

          minHeight: mobile
            ? "48px"
            : "44px",

          padding: mobile
            ? "12px 16px"
            : "10px var(--acc-nav-padding)",

          borderRadius: mobile
            ? "9px"
            : "7px",

          fontSize: mobile
            ? "16px"
            : "var(--acc-nav-font-size)",

          fontWeight: active ? 600 : 500,
          lineHeight: "1.4",

          whiteSpace: mobile
            ? "normal"
            : "nowrap",

          textDecoration: "none",

          color: active
            ? colors.accent
            : colors.text,

          backgroundColor:
            mobile && active
              ? colors.activeBg
              : "transparent",

          transition:
            "color 0.2s ease, background-color 0.2s ease",
        };
      }}
      onMouseEnter={(event) => {
        event.currentTarget.style.color =
          colors.accent;
      }}
      onMouseLeave={(event) => {
        const active =
          activeOverride !== undefined
            ? activeOverride
            : event.currentTarget.getAttribute(
                "aria-current"
              ) === "page";

        event.currentTarget.style.color =
          active ? colors.accent : colors.text;
      }}
    >
      {children}
    </NavLink>
  );
}

// ==================================================
// DESKTOP DROPDOWN
// ==================================================

function DesktopDropdown({
  label,
  links,
  isDark,
  isActive,
  pathname,
}) {
  const colors = getColors(isDark);

  return (
    <Menu.Root
      positioning={{
        placement: "bottom-start",
        gutter: 8,
      }}
    >
      <Menu.Trigger asChild>
        <Button
          className="acc-nav-dropdown"
          type="button"
          variant="ghost"
          size="sm"
          minH="44px"
          h="44px"
          px="var(--acc-nav-padding)"
          gap="4px"
          borderRadius="7px"
          fontSize="var(--acc-nav-font-size)"
          fontWeight={isActive ? 600 : 500}
          whiteSpace="nowrap"
          flexShrink={0}
          color={
            isActive
              ? colors.accent
              : colors.text
          }
          bg="transparent"
          _hover={{
            bg: "transparent",
            color: colors.accent,
          }}
          _focusVisible={{
            outline: "2px solid",
            outlineColor: colors.accent,
            outlineOffset: "2px",
          }}
        >
          {label}

          <MdKeyboardArrowDown size={17} />
        </Button>
      </Menu.Trigger>

      <Menu.Positioner>
        <Menu.Content
          minW="280px"
          maxW="360px"
          p="2"
          bg={colors.surface}
          color={colors.text}
          borderWidth="1px"
          borderColor={colors.border}
          borderRadius="12px"
          boxShadow="0 14px 36px rgba(0,0,0,0.16)"
          zIndex={1100}
        >
          {links.map((link) => {
            const active = matchesRoute(
              pathname,
              link.to
            );

            return (
              <Menu.Item
                key={link.to}
                value={link.to}
                asChild
                p="0"
                borderRadius="8px"
                bg={
                  active
                    ? colors.activeBg
                    : "transparent"
                }
                _hover={{
                  bg: colors.hoverBg,
                }}
              >
                <NavLink
                  to={link.to}
                  style={{
                    display: "flex",
                    alignItems: "center",

                    width: "100%",
                    minHeight: "46px",

                    padding: "12px 14px",
                    borderRadius: "8px",

                    fontSize: "15px",
                    fontWeight: active ? 600 : 500,

                    lineHeight: "1.5",
                    whiteSpace: "normal",

                    textDecoration: "none",

                    color: active
                      ? colors.accent
                      : colors.text,
                  }}
                >
                  {link.label}
                </NavLink>
              </Menu.Item>
            );
          })}
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>
  );
}

// ==================================================
// MOBILE DROPDOWN
// ==================================================

function MobileDropdown({
  label,
  links,
  isDark,
  isActive,
  pathname,
  onNavigate,
}) {
  const [expanded, setExpanded] =
    useState(isActive);

  const colors = getColors(isDark);

  useEffect(() => {
    if (isActive) {
      setExpanded(true);
    }
  }, [isActive]);

  return (
    <Box w="full">
      <Button
        type="button"
        variant="ghost"
        w="full"
        minH="48px"
        h="auto"
        px="16px"
        py="12px"
        justifyContent="space-between"
        borderRadius="9px"
        fontSize="16px"
        fontWeight={isActive ? 600 : 500}
        color={
          isActive
            ? colors.accent
            : colors.text
        }
        bg={
          isActive
            ? colors.activeBg
            : "transparent"
        }
        _hover={{
          bg: colors.hoverBg,
          color: colors.accent,
        }}
        aria-expanded={expanded}
        onClick={() => {
          setExpanded((value) => !value);
        }}
      >
        {label}

        <Box
          transition="transform 0.2s ease"
          transform={
            expanded
              ? "rotate(180deg)"
              : "rotate(0deg)"
          }
        >
          <MdKeyboardArrowDown size={20} />
        </Box>
      </Button>

      {expanded && (
        <VStack
          align="stretch"
          gap="1"
          pl="4"
          pt="1"
          pb="2"
        >
          {links.map((link) => (
            <NavItem
              key={link.to}
              to={link.to}
              isDark={isDark}
              mobile
              onClick={onNavigate}
              activeOverride={matchesRoute(
                pathname,
                link.to
              )}
            >
              {link.label}
            </NavItem>
          ))}
        </VStack>
      )}
    </Box>
  );
}

// ==================================================
// THEME TOGGLE
// ==================================================

function ThemeToggle({
  isDark,
  toggleTheme,
}) {
  const colors = getColors(isDark);

  return (
    <IconButton
      type="button"
      aria-label={
        isDark
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      title={
        isDark
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      variant="ghost"
      size="sm"
      minW="44px"
      minH="44px"
      flexShrink={0}
      borderRadius="10px"
      color={colors.text}
      _hover={{
        bg: colors.hoverBg,
        color: colors.accent,
      }}
      onClick={toggleTheme}
    >
      {isDark ? (
        <MdOutlineLightMode size={23} />
      ) : (
        <MdDarkMode size={23} />
      )}
    </IconButton>
  );
}

// ==================================================
// MAIN NAVBAR
// ==================================================

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const { theme, toggleTheme } =
    useThemeMode();

  const isDark = theme === "dark";
  const colors = getColors(isDark);

  const location = useLocation();
  const pathname = location.pathname;

  const programsActive =
    isProgramsRoute(pathname);

  // const admissionActive =
  //   isAdmissionRoute(pathname);

  const staffActive =
    isStaffRoute(pathname);

  // ================================================
  // CLOSE MOBILE MENU ON ROUTE CHANGE
  // ================================================

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search]);

  const closeMobileMenu = () => {
    setOpen(false);
  };

  // ================================================
  // NAVIGATION ITEM RENDERER
  // ================================================

  const renderNavItem = (
    link,
    mobile = false
  ) => (
    <NavItem
      key={link.to}
      to={link.to}
      isDark={isDark}
      mobile={mobile}
      onClick={
        mobile
          ? closeMobileMenu
          : undefined
      }
      activeOverride={
        link.to === "/programs"
          ? programsActive
          : undefined
      }
    >
      {link.label}
    </NavItem>
  );

  // ================================================
  // RENDER
  // ================================================

  return (
    <Box
      as="header"
      position="sticky"
      top="0"
      zIndex={1000}
      width="100%"
      bg={colors.navbar}
      color={colors.heading}
      borderBottomWidth="1px"
      borderColor={colors.border}
      boxShadow={
        isDark
          ? "0 2px 12px rgba(0,0,0,0.10)"
          : "0 2px 12px rgba(15,23,42,0.05)"
      }
      transition="background-color 0.2s ease"
    >
      <Container
        maxW="1600px"
        width="100%"
        minW="0"
        px={{
          base: 3,
          sm: 4,
          md: 5,
          xl: 6,
          "2xl": 8,
        }}
      >
        {/* ======================================
            SINGLE-ROW MAIN NAVBAR

            LEFT: BRAND
            CENTER: DESKTOP NAVIGATION
            RIGHT: THEME / MOBILE MENU
        ====================================== */}

        <Flex
          width="100%"
          minW="0"
          minH={{
            base: "68px",
            md: "72px",
          }}
          css={{
            "@media (min-width: 1200px)": {
              minHeight: "76px",
            },
          }}
          align="center"
          justify="space-between"
          flexWrap="nowrap"
          gap={{
            base: 2,
            md: 3,
            xl: 4,
          }}
        >
          {/* ==================================
              LEFT SECTION - BRAND
          ================================== */}

          <Link
            as={RouterLink}
            to="/"
            onClick={closeMobileMenu}
            flexShrink={0}
            display="flex"
            alignItems="center"
            textDecoration="none"
            _hover={{
              textDecoration: "none",
            }}
            _focusVisible={{
              outline: "2px solid",
              outlineColor: colors.accent,
              outlineOffset: "3px",
              borderRadius: "md",
            }}
          >
            <HStack
              gap={{
                base: 2,
                md: 3,
              }}
              align="center"
              flexWrap="nowrap"
            >
              {/* COLLEGE LOGO */}

              <Box
                w={{
                  base: "48px",
                  md: "56px",
                  xl: "60px",
                }}
                h={{
                  base: "48px",
                  md: "56px",
                  xl: "60px",
                }}
                flexShrink={0}
              >
                <Box
                  as="img"
                  src="/logo.png"
                  alt="Arakkha Computer College logo"
                  display="block"
                  w="100%"
                  h="100%"
                  objectFit="contain"
                />
              </Box>

              {/* COLLEGE NAME */}

              <Box flexShrink={0}>
                <Text
                  fontSize={{
                    base: "16px",
                    sm: "18px",
                    md: "20px",
                  }}
                  fontWeight="800"
                  lineHeight="1.15"
                  letterSpacing="0.3px"
                  color={colors.heading}
                  whiteSpace="nowrap"
                >
                  ARAKKHA
                </Text>

                <Text
                  mt="4px"
                  fontSize={{
                    base: "9px",
                    sm: "11px",
                    md: "12px",
                  }}
                  fontWeight="600"
                  letterSpacing="0.4px"
                  lineHeight="1.3"
                  color={colors.muted}
                  whiteSpace="nowrap"
                >
                  COMPUTER COLLEGE
                </Text>
              </Box>
            </HStack>
          </Link>

          {/* ==================================
              CENTER SECTION
              DESKTOP NAVIGATION

              Visible from 1200px
          ================================== */}

          <Flex
            as="nav"
            aria-label="Main navigation"
            css={{
              ...desktopOnly,
              ...compactNavigation,
            }}
            flex="1"
            minW="0"
            align="center"
            justify="center"
            flexWrap="nowrap"
            whiteSpace="nowrap"
          >
            {/* HOME */}

            {renderNavItem(mainLinks[0])}

            {/* ABOUT US */}

            {renderNavItem(mainLinks[1])}

            {/* ==================================
                TEMPORARILY DISABLED
                ADMISSION DROPDOWN
            ================================== */}

            {/*
            <DesktopDropdown
              label="Admission"
              links={admissionLinks}
              isDark={isDark}
              isActive={admissionActive}
              pathname={pathname}
            />
            */}

            {/* ENTRANCE INFORMATION */}

            {renderNavItem(admissionLinks[0])}

            {/* STAFF & ORGANIZATION */}

            <DesktopDropdown
              label="Staff & Organization"
              links={staffLinks}
              isDark={isDark}
              isActive={staffActive}
              pathname={pathname}
            />

            {/* NEWS / PROGRAMS / CONTACT */}

            {mainLinks
              .slice(2)
              .map((link) =>
                renderNavItem(link, false)
              )}
          </Flex>

          {/* ==================================
              RIGHT SECTION
              THEME TOGGLE / HAMBURGER
          ================================== */}

          <HStack
            gap={{
              base: 1,
              md: 2,
            }}
            align="center"
            flexShrink={0}
            flexWrap="nowrap"
          >
            {/* THEME TOGGLE */}

            <ThemeToggle
              isDark={isDark}
              toggleTheme={toggleTheme}
            />

            {/* ==================================
                HAMBURGER BUTTON

                Visible below 1200px
            ================================== */}

            <Box css={mobileOnly}>
              <IconButton
                type="button"
                aria-label={
                  open
                    ? "Close navigation"
                    : "Open navigation"
                }
                aria-expanded={open}
                aria-controls="acc-mobile-navigation"
                variant="ghost"
                minW="44px"
                minH="44px"
                borderRadius="10px"
                color={colors.text}
                _hover={{
                  bg: colors.hoverBg,
                  color: colors.accent,
                }}
                onClick={() => {
                  setOpen((value) => !value);
                }}
              >
                {open ? (
                  <MdClose size={25} />
                ) : (
                  <MdMenu size={25} />
                )}
              </IconButton>
            </Box>
          </HStack>
        </Flex>

        {/* ======================================
            MOBILE / TABLET NAVIGATION

            Visible below 1200px
        ====================================== */}

        <Box
          id="acc-mobile-navigation"
          as="nav"
          aria-label="Mobile navigation"
          css={mobileOnly}
          flexDirection="column"
          width="100%"
          minW="0"
        >
          {open && (
            <VStack
              w="full"
              align="stretch"
              gap="1"
              py="4"
              maxH={{
                base: "calc(100dvh - 68px)",
                md: "calc(100dvh - 72px)",
              }}
              overflowY="auto"
              borderTopWidth="1px"
              borderColor={colors.border}
            >
              {/* HOME */}

              {renderNavItem(
                mainLinks[0],
                true
              )}

              {/* ABOUT US */}

              {renderNavItem(
                mainLinks[1],
                true
              )}

              {/* ==================================
                  TEMPORARILY DISABLED
                  MOBILE ADMISSION DROPDOWN
              ================================== */}

              {/*
              <MobileDropdown
                label="Admission"
                links={admissionLinks}
                isDark={isDark}
                isActive={admissionActive}
                pathname={pathname}
                onNavigate={closeMobileMenu}
              />
              */}

              {/* ENTRANCE INFORMATION */}

              {renderNavItem(
                admissionLinks[0],
                true
              )}

              {/* STAFF & ORGANIZATION */}

              <MobileDropdown
                label="Staff & Organization"
                links={staffLinks}
                isDark={isDark}
                isActive={staffActive}
                pathname={pathname}
                onNavigate={closeMobileMenu}
              />

              {/* NEWS / PROGRAMS / CONTACT */}

              {mainLinks
                .slice(2)
                .map((link) =>
                  renderNavItem(link, true)
                )}
            </VStack>
          )}
        </Box>
      </Container>
    </Box>
  );
}