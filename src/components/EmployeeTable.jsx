import {
  Box, Table, TableHead, TableBody, TableRow, TableCell,
  Avatar, Typography, Chip, Tooltip,
} from "@mui/material";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";
import { getInitialsBg, formatCurrency, formatDate, STATUS_CONFIG, PERF_COLOR } from "../utils/format";

const COLUMNS = [
  { key: "name",        label: "Empleado",    sortable: true  },
  { key: "role",        label: "Cargo",       sortable: true  },
  { key: "department",  label: "Área",        sortable: true  },
  { key: "salary",      label: "Salario",     sortable: true  },
  { key: "performance", label: "Desempeño",   sortable: true  },
  { key: "joined",      label: "Ingreso",     sortable: true  },
  { key: "status",      label: "Estado",      sortable: false },
];

function PerfBar({ score }) {
  const color = PERF_COLOR(score);
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <Box sx={{ flex: 1, height: 4, borderRadius: 99, background: "#EBEBF0", overflow: "hidden" }}>
        <Box sx={{ width: `${score}%`, height: "100%", background: color, borderRadius: 99 }} />
      </Box>
      <Typography variant="caption" sx={{ color, fontWeight: 600, minWidth: 28 }}>
        {score}
      </Typography>
    </Box>
  );
}

function SortIcon({ active, dir }) {
  return (
    <UnfoldMoreIcon
      sx={{
        fontSize: 14,
        ml: 0.5,
        verticalAlign: "middle",
        opacity: active ? 1 : 0.3,
        transform: active && dir === "desc" ? "scaleY(-1)" : "none",
        transition: "transform 0.2s",
      }}
    />
  );
}

export function EmployeeTable({ employees, sortBy, sortDir, onSort }) {
  return (
    <Box sx={{ overflowX: "auto" }}>
      <Table sx={{ minWidth: 700 }}>
        <TableHead>
          <TableRow>
            {COLUMNS.map((col) => (
              <TableCell
                key={col.key}
                onClick={() => col.sortable && onSort(col.key)}
                sx={{ cursor: col.sortable ? "pointer" : "default", userSelect: "none", whiteSpace: "nowrap" }}
              >
                {col.label}
                {col.sortable && <SortIcon active={sortBy === col.key} dir={sortDir} />}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {employees.length === 0 && (
            <TableRow>
              <TableCell colSpan={7} sx={{ textAlign: "center", py: 5, color: "text.secondary" }}>
                No se encontraron empleados con ese criterio.
              </TableCell>
            </TableRow>
          )}

          {employees.map((emp) => {
            const { bg, text } = getInitialsBg(emp.name);
            const statusCfg     = STATUS_CONFIG[emp.status];

            return (
              <TableRow key={emp.id} hover sx={{ "&:last-child td": { border: 0 } }}>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <Avatar sx={{ width: 34, height: 34, fontSize: 12, fontWeight: 600, bgcolor: bg, color: text }}>
                      {emp.initials}
                    </Avatar>
                    <Typography variant="body1" fontWeight={500}>{emp.name}</Typography>
                  </Box>
                </TableCell>

                <TableCell sx={{ color: "text.secondary" }}>{emp.role}</TableCell>

                <TableCell>
                  <Typography
                    variant="caption"
                    sx={{
                      background: "#F6F5F2", color: "text.primary",
                      px: 1.25, py: 0.4, borderRadius: 1.5, fontWeight: 500,
                    }}
                  >
                    {emp.department}
                  </Typography>
                </TableCell>

                <TableCell sx={{ fontWeight: 500 }}>{formatCurrency(emp.salary)}</TableCell>

                <TableCell sx={{ minWidth: 130 }}>
                  <PerfBar score={emp.performance} />
                </TableCell>

                <TableCell sx={{ color: "text.secondary", whiteSpace: "nowrap" }}>
                  {formatDate(emp.joined)}
                </TableCell>

                <TableCell>
                  <Chip
                    label={statusCfg.label}
                    color={statusCfg.color}
                    size="small"
                    variant="outlined"
                  />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </Box>
  );
}
