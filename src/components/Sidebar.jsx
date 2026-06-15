import { Box, Typography } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import AssessmentIcon from "@mui/icons-material/Assessment";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import SettingsIcon from "@mui/icons-material/Settings";

const NAV_ITEMS = [
  { icon: DashboardIcon, label: "Dashboard",  active: true  },
  { icon: PeopleIcon,    label: "Empleados",  active: false },
  { icon: AssessmentIcon,label: "Reportes",   active: false },
  { icon: CalendarMonthIcon, label: "Licencias", active: false },
  { icon: SettingsIcon,  label: "Ajustes",    active: false },
];

export function Sidebar() {
  return (
    <Box sx={{
      width: 220,
      flexShrink: 0,
      background: "#1A1A2E",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      p: 2.5,
    }}>
      {/* Logo */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 4, px: 0.5 }}>
        <Box sx={{
          width: 30, height: 30, borderRadius: 2,
          background: "#E8845C",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <PeopleIcon sx={{ fontSize: 16, color: "#fff" }} />
        </Box>
        <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "0.9rem", letterSpacing: "-0.02em" }}>
          HR<span style={{ color: "#E8845C" }}>Flow</span>
        </Typography>
      </Box>

      {/* Nav */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5, flex: 1 }}>
        <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.3)", px: 1.25, mb: 1, display: "block", letterSpacing: "0.08em" }}>
          MENÚ
        </Typography>
        {NAV_ITEMS.map(({ icon: Icon, label, active }) => (
          <Box
            key={label}
            sx={{
              display: "flex", alignItems: "center", gap: 1.5,
              px: 1.25, py: 1, borderRadius: 2, cursor: "pointer",
              background: active ? "rgba(232,132,92,0.15)" : "transparent",
              color: active ? "#E8845C" : "rgba(255,255,255,0.45)",
              transition: "all 0.15s",
              "&:hover": {
                background: active ? "rgba(232,132,92,0.15)" : "rgba(255,255,255,0.06)",
                color: active ? "#E8845C" : "rgba(255,255,255,0.75)",
              },
            }}
          >
            <Icon sx={{ fontSize: 18 }} />
            <Typography variant="body2" fontWeight={active ? 600 : 400} sx={{ color: "inherit" }}>
              {label}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* User */}
      <Box sx={{
        display: "flex", alignItems: "center", gap: 1.25,
        p: 1.25, borderRadius: 2, background: "rgba(255,255,255,0.06)",
      }}>
        <Box sx={{
          width: 32, height: 32, borderRadius: "50%",
          background: "#E8845C", display: "flex", alignItems: "center",
          justifyContent: "center", fontSize: "0.7rem", fontWeight: 700, color: "#fff",
        }}>
          JA
        </Box>
        <Box>
          <Typography sx={{ color: "#fff", fontSize: "0.78rem", fontWeight: 500, lineHeight: 1.2 }}>
            Juan Admin
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.4)", fontSize: "0.68rem" }}>
            HR Director
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
