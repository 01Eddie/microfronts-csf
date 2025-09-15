import React from "react";
import { Box, TextField, Button, FormControlLabel, Checkbox, Stack, InputAdornment, IconButton } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';

export default function SearchFilters({
  filters,
  setFilters,
  onSearch,
  showDateRange,
  setShowDateRange,
}) {
  return (
    <Box sx={{ mb: 2 }}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems="center">
        <TextField
          label="Buscar por DNI, Nombre, Apellido"
          variant="outlined"
          size="medium"
          value={filters.dni}
          onChange={(e) => setFilters((s) => ({ ...s, dni: e.target.value }))}
          sx={{ width: { xs: "100%", sm: "40%"}, borderRadius: 8 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label='search'
                    onClick={onSearch}
                    edge="end"
                    color="primary"
                    sx={{ backgroundColor: 'success.light', '&:hover': { backgroundColor: 'success.light', color: '#fff' }, borderRadius: 1 }}
                    >
                    <SearchIcon />
                  </IconButton>
                </InputAdornment>
              )
            },
            
          }}
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={showDateRange}
              onChange={(e) => setShowDateRange(e.target.checked)}
            />
          }
          label="Por Rango de fecha"
        />
      </Stack>
    </Box>
  );
}