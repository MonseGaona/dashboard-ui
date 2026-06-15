export const formatCurrency = (value, currency = "USD") =>
  new Intl.NumberFormat("es-PY", { style: "currency", currency, maximumFractionDigits: 0 }).format(value);

export const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("es-PY", { year: "numeric", month: "short", day: "numeric" });

export const getInitialsBg = (name) => {
  const colors = [
    { bg: "#EEF3FD", text: "#3B61C4" },
    { bg: "#E6F7F2", text: "#1A7A5A" },
    { bg: "#FEF5E7", text: "#A06B0A" },
    { bg: "#FDF0F0", text: "#A03838" },
    { bg: "#F3EEF9", text: "#6B3BC4" },
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};

export const STATUS_CONFIG = {
  Activo:   { label: "Activo",   color: "success" },
  Inactivo: { label: "Inactivo", color: "default" },
  Licencia: { label: "Licencia", color: "warning" },
};

export const PERF_COLOR = (score) => {
  if (score >= 90) return "#2DB88A";
  if (score >= 80) return "#F5A623";
  return "#E05C5C";
};
