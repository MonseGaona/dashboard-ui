import { Box, TextField, Select, MenuItem, InputAdornment, Typography } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { DEPARTMENTS } from "../data/employees";

const selectSx = {
  minWidth: 160,
  "& .MuiSelect-select": { py: "8.5px", fontSize: "0.8125rem" },
};

export function FilterBar({ search, setSearch, deptFilter, setDeptFilter, statusFilter, setStatusFilter, count }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
      <TextField
        size="small"
        placeholder="Buscar empleado o cargo…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ fontSize: 17, color: "text.secondary" }} />
            </InputAdornment>
          ),
        }}
        sx={{ minWidth: 240, "& input": { py: "8.5px", fontSize: "0.8125rem" } }}
      />

      <Select
        size="small"
        value={deptFilter}
        onChange={(e) => setDeptFilter(e.target.value)}
        sx={selectSx}
      >
        <MenuItem value="Todos">Todos los departamentos</MenuItem>
        {DEPARTMENTS.map((d) => <MenuItem key={d} value={d}>{d}</MenuItem>)}
      </Select>

      <Select
        size="small"
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        sx={selectSx}
      >
        {["Todos", "Activo", "Inactivo", "Licencia"].map((s) => (
          <MenuItem key={s} value={s}>{s}</MenuItem>
        ))}
      </Select>

      <Typography variant="caption" color="text.secondary" sx={{ ml: "auto" }}>
        {count} resultado{count !== 1 ? "s" : ""}
      </Typography>
    </Box>
  );
}
