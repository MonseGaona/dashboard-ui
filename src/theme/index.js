import { createTheme } from "@mui/material";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary:   { main: "#1A1A2E", light: "#16213E", dark: "#0F0F1A" },
    secondary: { main: "#E8845C" },
    success:   { main: "#2DB88A", light: "#E6F7F2" },
    warning:   { main: "#F5A623", light: "#FEF5E7" },
    error:     { main: "#E05C5C", light: "#FDF0F0" },
    info:      { main: "#5C8BE0", light: "#EEF3FD" },
    background:{ default: "#F6F5F2", paper: "#FFFFFF" },
    text:      { primary: "#1A1A2E", secondary: "#7A7A8C" },
    divider:   "#EBEBF0",
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    h1: { fontWeight: 700, fontSize: "2rem",   letterSpacing: "-0.03em" },
    h2: { fontWeight: 600, fontSize: "1.5rem", letterSpacing: "-0.02em" },
    h3: { fontWeight: 600, fontSize: "1.1rem", letterSpacing: "-0.01em" },
    body1: { fontSize: "0.875rem", lineHeight: 1.6 },
    body2: { fontSize: "0.8125rem", lineHeight: 1.5 },
    caption: { fontSize: "0.75rem", letterSpacing: "0.03em" },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          border: "1px solid #EBEBF0",
          borderRadius: 16,
          transition: "box-shadow 0.2s ease",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 500,
          borderRadius: 10,
          fontSize: "0.8125rem",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 500, fontSize: "0.7rem" },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontWeight: 500,
          fontSize: "0.72rem",
          letterSpacing: "0.07em",
          textTransform: "uppercase",
          color: "#7A7A8C",
          borderBottom: "1px solid #EBEBF0",
          paddingTop: 10,
          paddingBottom: 10,
        },
        body: {
          borderBottom: "1px solid #F6F5F2",
          fontSize: "0.8125rem",
          paddingTop: 13,
          paddingBottom: 13,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          fontSize: "0.8125rem",
          "& fieldset": { borderColor: "#EBEBF0" },
          "&:hover fieldset": { borderColor: "#BDBDCC" },
        },
      },
    },
  },
});
