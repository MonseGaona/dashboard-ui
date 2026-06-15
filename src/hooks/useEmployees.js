import { useState, useMemo } from "react";
import { employees } from "../data/employees";

export function useEmployees() {
  const [search, setSearch]       = useState("");
  const [deptFilter, setDeptFilter] = useState("Todos");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [sortBy, setSortBy]       = useState("name");
  const [sortDir, setSortDir]     = useState("asc");

  const filtered = useMemo(() => {
    return employees
      .filter((e) => {
        const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) ||
          e.role.toLowerCase().includes(search.toLowerCase());
        const matchDept   = deptFilter === "Todos" || e.department === deptFilter;
        const matchStatus = statusFilter === "Todos" || e.status === statusFilter;
        return matchSearch && matchDept && matchStatus;
      })
      .sort((a, b) => {
        const aVal = typeof a[sortBy] === "string" ? a[sortBy].toLowerCase() : a[sortBy];
        const bVal = typeof b[sortBy] === "string" ? b[sortBy].toLowerCase() : b[sortBy];
        const dir  = sortDir === "asc" ? 1 : -1;
        return aVal > bVal ? dir : -dir;
      });
  }, [search, deptFilter, statusFilter, sortBy, sortDir]);

  const stats = useMemo(() => ({
    total:      employees.length,
    active:     employees.filter((e) => e.status === "Activo").length,
    onLeave:    employees.filter((e) => e.status === "Licencia").length,
    avgSalary:  Math.round(employees.reduce((s, e) => s + e.salary, 0) / employees.length),
    avgPerf:    Math.round(employees.reduce((s, e) => s + e.performance, 0) / employees.length),
  }), []);

  const toggleSort = (field) => {
    if (sortBy === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortBy(field); setSortDir("asc"); }
  };

  return {
    filtered, stats,
    search, setSearch,
    deptFilter, setDeptFilter,
    statusFilter, setStatusFilter,
    sortBy, sortDir, toggleSort,
  };
}
