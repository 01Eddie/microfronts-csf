import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  Divider,
  Paper,
} from "@mui/material";
import SearchFilters from "@/components/Patients/SearchFilters";
import PatientsTable from "@/components/Patients/PatientsTable";
import api from "@/common/lib/api";

export default function MisPacientesModule() {
  const [filters, setFilters] = useState({ dni: "", nombre: "", apellido: "" });
  const [showDateRange, setShowDateRange] = useState(false);

  const sedes = ["TODAS LAS SEDES", "SEDE JESUS MARIA", "SEDE CAMACHO", "SEDE LA MOLINA"];
  const estados = ["Todos", "Reservados", "En Espera", "En Atencion", "Atendidos", "No llego"];

  const [sedeIndex, setSedeIndex] = useState(0); // por defecto TODAS LAS SEDES
  const [estadoIndex, setEstadoIndex] = useState(0); // por defecto Todos

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  // pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(15);

  const fetchList = async () => {
    setLoading(true);
    try {
      const res = await api.get("/TestFrontEnd/listadoAtenciones");
      setRows(Array.isArray(res.data) ? res.data : res.data.data ?? []);
    } catch (err) {
      console.error("Error al cargar listado:", err);
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  const handleSearch = () => {
    fetchList();
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4 }}>
      <Box sx={{ mb: 2 }}>
        <Typography variant="h4" sx={{ color: "primary.main", fontWeight: "bold" }}>
          Mis Pacientes
        </Typography>
        <Typography variant="body2" sx={{ color: "text.primary" }}>
          Tu lista de pacientes agendados para el día de hoy.
        </Typography>
      </Box>

      <Paper sx={{ p: 2, mb: 2 }}>
        <SearchFilters
          filters={filters}
          setFilters={setFilters}
          onSearch={handleSearch}
          showDateRange={showDateRange}
          setShowDateRange={setShowDateRange}
        />
      </Paper>

      <Box sx={{ mb: 1 }}>
        <Tabs
          value={sedeIndex}
          onChange={(e, v) => setSedeIndex(v)}
          variant="scrollable"
          scrollButtons="auto"
          textColor="inherit"
          sx={{
            "& .MuiTab-root": { textTransform: "none" },
            "& .Mui-selected": { bgcolor: "primary.main", color: "#fff", borderRadius: 1 },
          }}
        >
          {sedes.map((s) => (
            <Tab key={s} label={s} />
          ))}
        </Tabs>
      </Box>

      <Box sx={{ mb: 2 }}>
        <Tabs
          value={estadoIndex}
          onChange={(e, v) => setEstadoIndex(v)}
          variant="scrollable"
          scrollButtons="auto"
          textColor="inherit"
          sx={{
            "& .MuiTab-root": { textTransform: "none" },
            "& .Mui-selected": { bgcolor: "primary.main", color: "#fff", borderRadius: 1 },
          }}
        >
          {estados.map((s) => (
            <Tab key={s} label={s} />
          ))}
        </Tabs>
      </Box>

      <Box sx={{ mb: 3 }}>
        <PatientsTable
          rows={rows}
          page={page}
          setPage={setPage}
          rowsPerPage={rowsPerPage}
          setRowsPerPage={setRowsPerPage}
        />
      </Box>
    </Container>
  );
}