import { css, sva } from "@/styled-system/css";

export const btn = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  fontSize: "md",
  bg: "blue.500",
  px: "6",
  py: "2",
  m: "4",
  color: "white",
  rounded: "md",
  cursor: "pointer",
  _hover: { bg: "blue.600" },
});

export const appStyles = sva({
  slots: ["body", "nav", "navLink", "main", "logo", "increment", "link"],
  base: {
    body: {
      m: "0",
      fontFamily: "[system-ui, -apple-system, sans-serif]",
      textAlign: "center",
    },
    nav: {
      p: "0.5",
      bg: "[#282c34]",
    },
    navLink: {
      display: "inline-block",
      m: "0.5",
      p: "[0.4rem 0.75rem]",
      rounded: "[0.5rem]",
      color: "blue.400",
      fontWeight: "semibold",
      textDecoration: "none",
      transition: `[
        background-color 150ms ease,
        color 150ms ease
      ]`,
      _hover: { bg: "white/10", color: "blue.100" },
    },
    main: { py: "12", px: "4" },
    logo: {
      h: "[24vmin]",
      mx: "auto",
      pointerEvents: "none",
      animation: "[spin 20s linear infinite]",
    },
    increment: {
      display: "inline-flex",
      alignItems: "center",
      gap: "2",
      fontSize: "md",
      py: "2",
      px: "6",
      cursor: "pointer",
    },
    link: {
      color: "[#1d5f91]",
      fontWeight: "semibold",
      textDecorationLine: "underline",
      textDecorationColor: "[#7bb6df]",
      textDecorationThickness: "0.1rem",
      textUnderlineOffset: "0.2rem",
      transition: "[color 150ms ease]",
      _hover: { color: "[#123f63]" },
    },
  },
});
