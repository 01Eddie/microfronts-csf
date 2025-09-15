import React, { useState } from "react";
import { AppBar, Box, Button, IconButton, ListItemButton, ListItemText, Menu, Toolbar, Typography } from "@mui/material";
import { useRouter } from "next/router";
import { AccountCircle } from "@mui/icons-material";

export default function Header() {
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    handleMenuClose();
    router.push("/Login");
  };

  return (
    <AppBar position="fixed" sx={{ bgcolor: "white", boxShadow: 1 }}>
    <Toolbar
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Box>
        <img
          src="/nuevo-logo-san-felipe-final.svg"
          alt="Logo"
          width="150"
          style={{ marginLeft: "78px" }}
        />
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", marginRight: "20px" }}>
        <Typography variant="body1" sx={{ color: "black", marginRight: 1 }}>
          Admin
        </Typography>
        <IconButton onClick={handleMenuOpen} color="inherit">
          <AccountCircle sx={{ color: "black" }} />
        </IconButton>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          PaperProps={{
            sx: { width: 200 },
          }}
        >
          <ListItemButton onClick={handleLogout}>
            <ListItemText primary="Cerrar sesión" />
          </ListItemButton>
        </Menu>
      </Box>
    </Toolbar>
  </AppBar>
  );
}