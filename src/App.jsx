import { ThemeProvider, CssBaseline, Box } from "@mui/material";
import { theme }     from "./theme";
import { Sidebar }   from "./components/Sidebar";
import { Dashboard } from "./pages/Dashboard";

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "flex", minHeight: "100vh", background: "background.default" }}>
        <Sidebar />
        <Dashboard />
      </Box>
    </ThemeProvider>
  );
}
