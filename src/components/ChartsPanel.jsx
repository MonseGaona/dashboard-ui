import { Box, Card, CardContent, Typography } from "@mui/material";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  AreaChart, Area, CartesianGrid,
} from "recharts";
import { salaryByDept, headcountTrend } from "../data/employees";
import { formatCurrency } from "../utils/format";

const CustomTooltip = ({ active, payload, label, formatter }) => {
  if (!active || !payload?.length) return null;
  return (
    <Box sx={{
      background: "#1A1A2E", color: "#fff", borderRadius: 2,
      px: 1.5, py: 1, fontSize: "0.75rem",
    }}>
      <div style={{ opacity: 0.6, marginBottom: 2 }}>{label}</div>
      <div style={{ fontWeight: 600 }}>{formatter ? formatter(payload[0].value) : payload[0].value}</div>
    </Box>
  );
};

export function ChartsPanel() {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.4fr 1fr" }, gap: 2 }}>
      <Card>
        <CardContent sx={{ p: "20px !important" }}>
          <Typography variant="h3" mb={0.5}>Salario por área</Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 2 }}>
            Promedio mensual en USD
          </Typography>
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={salaryByDept} barSize={28}>
              <XAxis dataKey="dept" tick={{ fontSize: 11, fill: "#7A7A8C" }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip
                content={<CustomTooltip formatter={(v) => formatCurrency(v)} />}
                cursor={{ fill: "rgba(0,0,0,0.04)" }}
              />
              <Bar dataKey="avg" fill="#1A1A2E" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardContent sx={{ p: "20px !important" }}>
          <Typography variant="h3" mb={0.5}>Crecimiento de equipo</Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 2 }}>
            Headcount — 2025
          </Typography>
          <ResponsiveContainer width="100%" height={190}>
            <AreaChart data={headcountTrend}>
              <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#E8845C" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#E8845C" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#F0EFF0" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#7A7A8C" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#7A7A8C" }} axisLine={false} tickLine={false} width={20} />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#E8845C", strokeWidth: 1 }} />
              <Area
                type="monotone" dataKey="total"
                stroke="#E8845C" strokeWidth={2}
                fill="url(#grad)"
                dot={{ r: 4, fill: "#E8845C", stroke: "#fff", strokeWidth: 2 }}
                activeDot={{ r: 5 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </Box>
  );
}
