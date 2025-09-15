import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Accordion, AccordionDetails, AccordionSummary, Box, Button, CircularProgress, Paper, Typography } from "@mui/material";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import api from "@/common/lib/api";
import AlergiaModal from "@/components/AlergiaModal/AlergiaModal";
import DiagnosticoTabs from "@/components/DiagnosticoTabs";

const Home = (props) => {
  const router = useRouter();
  const { nroDocumento } = router.query;
  const [open, setOpen] = useState(false);
  const [paciente, setPaciente] = useState(null);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [loadingOpt, setLoadingOpt] = useState(true);

  useEffect(() => {
    if (nroDocumento) {
      api
      .get(`/TestFrontEnd/datoPacientexAtencion?nroDocumento=${nroDocumento}`)
        .then((res) => setPaciente(res.data))
        .catch((err) => console.error("Error cargando paciente:", err))
        .finally(() => setLoading(false));
    }
  }, [nroDocumento]);

  useEffect(() => {
      api
      .get(`/TestFrontEnd/opcionesXAtencion?tipoAtencion=Ambulatorio`)
      .then((res) => {
        setData(res.data);
      })
      .catch(() => {
        setData(null);
      })
      .finally(() => setLoadingOpt(false));
  }, []);

  if (loading || loadingOpt) return <CircularProgress sx={{ m: 4 }} />;

  if (!paciente) {
    return <Typography variant="h6" color="error">Paciente no encontrado</Typography>;
  }

  if (!data) {
    return (<Typography color="error" sx={{ p: 2 }}>No se pudo cargar la información.</Typography>);
  }

  return (
    <>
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
        <Button variant="contained" color="error" onClick={() => setOpen(true)}>Presenta Alergia</Button>
      </Box>
      </Paper>

      <Paper sx={{ m: 3, p: 2 }}>
      {data.subgrupos.map((sub) => (
        <Accordion 
          key={sub.id}
          sx={{
            bgcolor: "primary.main",
            color: "white",
            mb: 1,
            "& .MuiAccordionSummary-content": {
              color: "white",
            },
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6">{sub.nombre}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <DiagnosticoTabs codAtencion={'AT-202302-001'} />
          </AccordionDetails>
        </Accordion>
      ))}
    </Paper>

    <AlergiaModal open={open} onClose={() => setOpen(false)} />
    </>
  );
};

Home.getInitialProps = async () => {
  return {
    ssr: "HOLA SSR",
  };
};

export default Home;
