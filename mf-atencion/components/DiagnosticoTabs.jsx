import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Tabs,
  Tab,
  Typography,
  TextField,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Checkbox,
  Paper,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import axios from "axios";
import api from "@/common/lib/api";

export default function DiagnosticoTabs({ codAtencion }) {
  const [tab, setTab] = useState(0);
  const [diagnosticos, setDiagnosticos] = useState([]);

  const handleChange = (event, newValue) => {
    setTab(newValue);
  };

  useEffect(() => {
    if (!codAtencion) return;
    axios
      api.get(`/TestFrontEnd/diagnosticoXAtencion?codAtencion=${codAtencion}`)
      .then((res) => setDiagnosticos(res.data))
      .catch((err) => console.error("Error cargando diagnósticos", err));
  }, [codAtencion]);

  return (
    <Box>
    <Tabs
      value={tab}
      onChange={handleChange}
      textColor="inherit"
      TabIndicatorProps={{ style: { backgroundColor: "white" } }}
      sx={{
        bgcolor: "#1565c0",
        color: "white",
        borderRadius: 1,
        mb: 2,
      }}
    >
      <Tab sx={{ flex: 1 }} label="Registrar Nuevo Diagnóstico" />
      <Tab sx={{ flex: 1 }} label="Mis Favoritos" />
    </Tabs>

    <Grid container spacing={2}>
        {tab === 0 && (
          <Box>
            <Typography variant="h6" gutterBottom>
              Búsqueda de diagnóstico
            </Typography>

            <Box display="flex" gap={1} mb={2}>
              <TextField
                fullWidth
                size="small"
                label="Buscar por Descripción o Código CIE-10"
              />
              <Button variant="contained" color="success">
                <SearchIcon />
              </Button>
            </Box>

            <Typography color="primary" gutterBottom>
              Diagnóstico seleccionado:
            </Typography>

            <Paper>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell><strong>Fav</strong></TableCell>
                    <TableCell><strong>CIE-10</strong></TableCell>
                    <TableCell><strong>Diagnóstico</strong></TableCell>
                    <TableCell><strong>P</strong></TableCell>
                    <TableCell><strong>R</strong></TableCell>
                    <TableCell><strong>D</strong></TableCell>
                    <TableCell><strong>Especificación</strong></TableCell>
                    <TableCell><strong>Añadir</strong></TableCell>
                    <TableCell><strong>Quitar</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {diagnosticos.map((diag) => (
                    <TableRow key={diag.idDiag}>
                      <TableCell>
                        <IconButton>
                          <StarBorderIcon />
                        </IconButton>
                      </TableCell>
                      <TableCell>{diag.cie}</TableCell>
                      <TableCell>{diag.diagnostico}</TableCell>
                      <TableCell>
                        <Checkbox
                          size="small"
                          checked={diag.tipoDiag === "P"}
                        />
                      </TableCell>
                      <TableCell>
                        <Checkbox
                          size="small"
                          checked={diag.tipoDiag === "R"}
                        />
                      </TableCell>
                      <TableCell>
                        <Checkbox
                          size="small"
                          checked={diag.tipoDiag === "D"}
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          size="small"
                          defaultValue={diag.especificion}
                        />
                      </TableCell>
                      <TableCell>
                        <IconButton color="success">
                          <AddIcon />
                        </IconButton>
                      </TableCell>
                      <TableCell>
                        <IconButton color="error">
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Paper>
          </Box>
        )}

        {tab === 1 && (
          <Grid item xs={12}>
            <Typography variant="h6">Mis Favoritos</Typography>
          </Grid>
        )}
      </Grid>
    </Box>
  );
}