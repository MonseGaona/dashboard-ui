import { Box, Card, CardContent, Typography } from "@mui/material";
import { KpiCards }      from "../components/KpiCards";
import { ChartsPanel }   from "../components/ChartsPanel";
import { FilterBar }     from "../components/FilterBar";
import { EmployeeTable } from "../components/EmployeeTable";
import { useEmployees }  from "../hooks/useEmployees";

export function Dashboard() {
  const {
    filtered, stats,
    search, setSearch,
    deptFilter, setDeptFilter,
    statusFilter, setStatusFilter,
    sortBy, sortDir, toggleSort,
  } = useEmployees();

  return (
    <Box sx={{ flex: 1, overflowY: "auto", p: 3.5, display: "flex", flexDirection: "column", gap: 3 }}>
      <Box>
        <Typography variant="h1" sx={{ fontSize: "1.6rem !important" }}>
          Panel de recursos humanos
        </Typography>
        <Typography variant="body2" color="text.secondary" mt={0.5}>
          Resumen general del equipo · junio 2025
        </Typography>
      </Box>

      <KpiCards stats={stats} />

      <ChartsPanel />

      <Card>
        <CardContent sx={{ p: "20px !important" }}>
          <Box sx={{ mb: 2.5 }}>
            <Typography variant="h3" mb={0.5}>Directorio de empleados</Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 2 }}>
              Haz clic en los encabezados de columna para ordenar
            </Typography>
            <FilterBar
              search={search} setSearch={setSearch}
              deptFilter={deptFilter} setDeptFilter={setDeptFilter}
              statusFilter={statusFilter} setStatusFilter={setStatusFilter}
              count={filtered.length}
            />
          </Box>
          <EmployeeTable
            employees={filtered}
            sortBy={sortBy}
            sortDir={sortDir}
            onSort={toggleSort}
          />
        </CardContent>
      </Card>
    </Box>
  );
}
