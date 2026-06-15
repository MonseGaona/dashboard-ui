import { Box, Card, CardContent, Typography } from "@mui/material";
import { formatCurrency } from "../utils/format";

const cards = (stats) => [
  {
    label: "Total empleados",
    value: stats.total,
    sub: `${stats.active} activos`,
    accent: "#1A1A2E",
    bg: "#F6F5F2",
  },
  {
    label: "Tasa de actividad",
    value: `${Math.round((stats.active / stats.total) * 100)}%`,
    sub: `${stats.onLeave} en licencia`,
    accent: "#2DB88A",
    bg: "#E6F7F2",
  },
  {
    label: "Salario promedio",
    value: formatCurrency(stats.avgSalary),
    sub: "mensual bruto",
    accent: "#5C8BE0",
    bg: "#EEF3FD",
  },
  {
    label: "Desempeño promedio",
    value: `${stats.avgPerf}`,
    sub: "sobre 100 pts",
    accent: "#E8845C",
    bg: "#FDF2ED",
  },
];

export function KpiCards({ stats }) {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 2 }}>
      {cards(stats).map(({ label, value, sub, accent, bg }) => (
        <Card key={label} sx={{ background: bg, border: "none" }}>
          <CardContent sx={{ p: "20px !important" }}>
            <Typography
              variant="caption"
              sx={{ color: accent, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", opacity: 0.7 }}
            >
              {label}
            </Typography>
            <Typography
              variant="h2"
              sx={{ color: accent, mt: 0.5, mb: 0.25, fontSize: "1.75rem !important" }}
            >
              {value}
            </Typography>
            <Typography variant="caption" sx={{ color: accent, opacity: 0.55 }}>
              {sub}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
