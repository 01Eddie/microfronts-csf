import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import api from "@/common/lib/api";
import { Box, CircularProgress, Paper, Typography } from "@mui/material";

const NroDocumento = () => {
  const router = useRouter();
  console.log("router.query: ", router);
  const { nroDocumento } = router.query;
  console.log("nroDocumento: ", nroDocumento);
  const [paciente, setPaciente] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (nroDocumento) {
      api
      .get(`/TestFrontEnd/datoPacientexAtencion?nroDocumento=${nroDocumento}`)
        .then((res) => setPaciente(res.data))
        .catch((err) => console.error("Error cargando paciente:", err))
        .finally(() => setLoading(false));
    }
  }, [nroDocumento]);

  if (loading) return <CircularProgress sx={{ m: 4 }} />;

  if (!paciente) {
    return <Typography variant="h6" color="error">Paciente no encontrado</Typography>;
  }

  return (
    <Paper sx={{ p: 3, m: 3 }}>
      <Typography variant="h4" color="primary" gutterBottom>
        Historial del Paciente
      </Typography>
      <Box>
        <Typography><strong>Nombre:</strong> {paciente.nombres} {paciente.apePaterno} {paciente.apeMaterno}</Typography>
        <Typography><strong>Documento:</strong> {paciente.tipoDocumento} {paciente.nroDocumento}</Typography>
        <Typography><strong>Fecha Nacimiento:</strong> {paciente.nacFecha}</Typography>
        <Typography><strong>Código Atención:</strong> {paciente.codAtencion}</Typography>
        <Typography><strong>Fecha Cita:</strong> {paciente.fechaCita}</Typography>
        <Typography><strong>Hora Llegada:</strong> {paciente.horaLlegada ?? "-"}</Typography>
        <Typography><strong>Tipo Atención:</strong> {paciente.tipoAtencion}</Typography>
        <Typography><strong>Estado:</strong> {paciente.estadoAtencion}</Typography>
      </Box>
    </Paper>
  );
}

NroDocumento.getInitialProps = async () => {
  return {
    ssr: "HOLA SSR",
  };
};

export default NroDocumento;
