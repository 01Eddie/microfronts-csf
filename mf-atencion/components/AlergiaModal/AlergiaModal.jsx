import React, { useState, useEffect } from "react";
import {
  Modal,
  Box,
  Typography,
  Checkbox,
  FormControlLabel,
  TextField,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  Grid,
  Button,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import { style } from "./styleModal";
import api from "@/common/lib/api";


export default function AlergiaModal({ open, onClose }) {
  const [alergia, setAlergia] = useState(null); // "si" o "no"
  const [cieList, setCieList] = useState([]);
  const [filteredCie, setFilteredCie] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (open) {
      api.get("/TestFrontEnd/cie").then((res) => {
        setCieList(res.data);
        setFilteredCie(res.data);
      });
    }
  }, [open]);

  const handleSearch = () => {
    if (!search) {
      setFilteredCie(cieList);
    } else {
      setFilteredCie(
        cieList.filter((item) =>
          item.descripcion.toLowerCase().includes(search.toLowerCase())
        )
      );
    }
  };

  const handleSelect = (item) => {
    if (!selectedItems.some((i) => i.codigo === item.codigo)) {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const handleRemove = (codigo) => {
    setSelectedItems(selectedItems.filter((i) => i.codigo !== codigo));
  };

  const handleSave = () => {
    console.log("Datos a guardar:", {
      alergia,
      selectedItems,
      alimento: document.getElementById("alimento").value,
      otros: document.getElementById("otros").value,
    });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <div style={{display: 'flex', alignItems: 'center'}}>
          <Typography variant="h6">Declaratoria de alergias</Typography>
          <Box display="flex" gap={2} my={2} ml={3}>
          <FormControlLabel
            control={
              <Checkbox
                checked={alergia === "si"}
                onChange={() => setAlergia("si")}
              />
            }
            label="Sí"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={alergia === "no"}
                onChange={() => setAlergia("no")}
              />
            }
            label="No"
          />
        </Box>
          </div>

          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} md={7}>
            <Typography variant="subtitle1" gutterBottom>
              Principio Activo
            </Typography>
            <Box display="flex" gap={1} mb={2}>
              <TextField
                fullWidth
                size="small"
                label="Buscar por principio activo"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Button
                variant="contained"
                color="success"
                onClick={handleSearch}
              >
                <SearchIcon />
              </Button>
            </Box>

            <Paper variant="outlined" sx={{ maxHeight: 200, overflowY: "auto" }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell><strong>Nombre</strong></TableCell>
                    <TableCell align="right">Acción</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredCie.map((item) => (
                    <TableRow key={item.codigo}>
                      <TableCell>{item.descripcion}</TableCell>
                      <TableCell align="right">
                        <Button
                          size="small"
                          variant="contained"
                          onClick={() => handleSelect(item)}
                        >
                          Agregar
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Paper>

            {selectedItems.length > 0 && (
              <Paper
                variant="outlined"
                sx={{ mt: 2, maxHeight: 200, overflowY: "auto" }}
              >
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell><strong>Nombre</strong></TableCell>
                      <TableCell align="right">Acción</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {selectedItems.map((item) => (
                      <TableRow key={item.codigo}>
                        <TableCell>{item.descripcion}</TableCell>
                        <TableCell align="right">
                          <Button
                            size="small"
                            color="error"
                            onClick={() => handleRemove(item.codigo)}
                          >
                            Quitar
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Paper>
            )}
          </Grid>

          <Grid item xs={12} md={5} flex={1}>
            <Typography variant="subtitle1" gutterBottom>
              Alimento
            </Typography>
            <TextField
              id="alimento"
              fullWidth
              multiline
              rows={3}
              placeholder="Ingrese alimento"
            />
            <Typography variant="subtitle1" gutterBottom sx={{ mt: 2 }}>
              Otros
            </Typography>
            <TextField
              id="otros"
              fullWidth
              multiline
              rows={3}
              placeholder="Ingrese otros"
            />
          </Grid>
        </Grid>

        <Box display="flex" justifyContent="flex-end" gap={2} mt={3}>
          <Button variant="contained" color="success" onClick={handleSave}>
            Guardar
          </Button>
          <Button variant="outlined" onClick={onClose}>
            Salir
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}