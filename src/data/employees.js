export const DEPARTMENTS = ["Tech", "Producto", "RRHH", "Marketing", "Operaciones"];

export const STATUS = {
  ACTIVE: "Activo",
  INACTIVE: "Inactivo",
  LEAVE: "Licencia",
};

export const employees = [
  { id: 1,  name: "Ana Gómez",      initials: "AG", role: "UX Lead",          department: "Producto",    status: STATUS.ACTIVE,   salary: 3800, joined: "2021-03-12", performance: 92 },
  { id: 2,  name: "Luis Martínez",  initials: "LM", role: "Backend Engineer", department: "Tech",        status: STATUS.ACTIVE,   salary: 4200, joined: "2020-07-01", performance: 88 },
  { id: 3,  name: "Carla Ruiz",     initials: "CR", role: "HR Manager",       department: "RRHH",        status: STATUS.ACTIVE,   salary: 3500, joined: "2019-11-15", performance: 95 },
  { id: 4,  name: "Pedro Silva",    initials: "PS", role: "Frontend Engineer", department: "Tech",       status: STATUS.LEAVE,    salary: 3900, joined: "2022-01-20", performance: 84 },
  { id: 5,  name: "Sofía Benítez",  initials: "SB", role: "Marketing Lead",   department: "Marketing",   status: STATUS.ACTIVE,   salary: 3200, joined: "2021-09-05", performance: 90 },
  { id: 6,  name: "Diego López",    initials: "DL", role: "Data Analyst",     department: "Tech",        status: STATUS.ACTIVE,   salary: 3600, joined: "2022-05-10", performance: 87 },
  { id: 7,  name: "Valentina Cruz", initials: "VC", role: "Product Manager",  department: "Producto",    status: STATUS.ACTIVE,   salary: 4500, joined: "2020-02-28", performance: 93 },
  { id: 8,  name: "Mateo Herrera",  initials: "MH", role: "DevOps Engineer",  department: "Tech",        status: STATUS.INACTIVE, salary: 4000, joined: "2021-06-14", performance: 79 },
  { id: 9,  name: "Lucía Morales",  initials: "LM", role: "Content Strategist",department: "Marketing",  status: STATUS.ACTIVE,   salary: 2900, joined: "2023-01-03", performance: 85 },
  { id: 10, name: "Andrés Vega",    initials: "AV", role: "Scrum Master",     department: "Operaciones", status: STATUS.ACTIVE,   salary: 3700, joined: "2020-10-22", performance: 91 },
];

export const salaryByDept = DEPARTMENTS.map((dept) => {
  const deptEmployees = employees.filter((e) => e.department === dept);
  return {
    dept,
    avg: deptEmployees.length
      ? Math.round(deptEmployees.reduce((sum, e) => sum + e.salary, 0) / deptEmployees.length)
      : 0,
    count: deptEmployees.length,
  };
});

export const headcountTrend = [
  { month: "Ene", total: 7 },
  { month: "Feb", total: 7 },
  { month: "Mar", total: 8 },
  { month: "Abr", total: 8 },
  { month: "May", total: 9 },
  { month: "Jun", total: 10 },
];
