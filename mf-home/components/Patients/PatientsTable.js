// components/Patients/PatientsTable.js
import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Tooltip,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Box,
  Select,
  FormControl,
  InputLabel,
  TablePagination,
  Typography,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useRouter } from "next/router";

const tipoColors = {
  Presencial: { bgcolor: "#c7f16b", color: "#1b5e20" },
  Virtual: { bgcolor: "#e0e0e0", color: "#424242" }, 
  Procedimiento: { bgcolor: "#fff59d", color: "#f57f17" },
};

export default function PatientsTable({ rows, page, setPage, rowsPerPage, setRowsPerPage }) {
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuRow, setMenuRow] = useState(null);

  const handleMenuOpen = (event, row) => {
    setAnchorEl(event.currentTarget);
    setMenuRow(row);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
    setMenuRow(null);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleVerHistorial = (row) => {
    router.push(`/Pacientes/${row.nroDocumento}`);
  };

  const total = rows.length;

  const paginated = rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Paper>
      <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="body2">
          Mostrando {paginated.length} pacientes de {total}
        </Typography>

        <FormControl variant="standard" size="small" sx={{ minWidth: 120 }}>
          <InputLabel id="rows-per-page-label">Registros</InputLabel>
          <Select
            labelId="rows-per-page-label"
            value={rowsPerPage}
            onChange={handleChangeRowsPerPage}
            label="Registros"
          >
            <option value={15}>15</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </Select>
        </FormControl>
      </Box>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Atención</strong></TableCell>
              <TableCell><strong>DNI / CE</strong></TableCell>
              <TableCell><strong>Nombres y Apellidos</strong></TableCell>
              <TableCell><strong>Edad</strong></TableCell>
              <TableCell><strong>Fecha cita</strong></TableCell>
              <TableCell><strong>Hora cita</strong></TableCell>
              <TableCell><strong>Hora de llegada</strong></TableCell>
              <TableCell><strong>Tipo de atención</strong></TableCell>
              <TableCell><strong>Estado</strong></TableCell>
              <TableCell><strong>Historial</strong></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginated.map((row) => {
              const fullName = `${row.nombres} ${row.apePaterno} ${row.apeMaterno}`;
              // compute age
              let edad = "";
              if (row.nacFecha) {
                const birth = new Date(row.nacFecha);
                const diff = Date.now() - birth.getTime();
                edad = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
              }

              return (
                <TableRow key={row.pacienteid}>
                  <TableCell>{row.codAtencion}</TableCell>
                  <TableCell>{`${row.tipoDocumento} ${row.nroDocumento}`}</TableCell>
                  <TableCell>{fullName}</TableCell>
                  <TableCell>{edad}</TableCell>
                  <TableCell>{row.fechaCita}</TableCell>
                  <TableCell>{row.horaCita ?? "-"}</TableCell>
                  <TableCell>{row.horaLlegada ?? "-"}</TableCell>
                  <TableCell>
                    <Tooltip title={row.tipoAtencion}>
                      <Box
                        sx={{
                          px: 1,
                          py: 0.5,
                          borderRadius: 1,
                          display: "inline-block",
                          ...tipoColors[row.tipoAtencion] ?? {
                            bgcolor: "#e0e0e0",
                            color: "#000",
                          },
                        }}
                      >
                        {row.tipoAtencion}
                      </Box>
                    </Tooltip>
                  </TableCell>
                  <TableCell>{row.estadoAtencion}</TableCell>
                  <TableCell>
                    <Button variant="contained" size="small" sx={{ bgcolor: "#4caf50", color: "#fff", mr: 1 }}>
                      Ver historial
                    </Button>
                    <IconButton size="small" onClick={(e) => handleMenuOpen(e, row)}>
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={total}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[15, 20, 50]}
      />

      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
      <MenuItem
          onClick={() => {
            if (menuRow) handleVerHistorial(menuRow);
            handleMenuClose();
          }}
        >
          Ver historial
        </MenuItem>
      </Menu>
    </Paper>
  );
}