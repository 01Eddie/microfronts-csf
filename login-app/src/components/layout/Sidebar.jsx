import React, { useEffect, useState } from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  IconButton,
  // Tooltip,
  Box,
  ListItem,
} from "@mui/material";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import EmergencyIcon from "@mui/icons-material/Emergency";
import HomeIcon from "@mui/icons-material/Home";
import EventIcon from "@mui/icons-material/Event";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import api from "@/common/lib/api";

const drawerWidth = 240;
const menuItemsTop = [
  { text: "Ambulancia", icon: <LocalShippingIcon /> },
  { text: "Hospital", icon: <LocalHospitalIcon /> },
  { text: "Emergencia", icon: <EmergencyIcon /> },
];
const menuItemsBottom = [
  { text: "Mi Inicio", icon: <HomeIcon /> },
  { text: "Mi Agenda", icon: <EventIcon /> },
];

export default function Sidebar() {
  const [open, setOpen] = useState(true);
  const [data, setData] = useState({});

  const toggleDrawer = () => setOpen(!open);

useEffect(() => {
    api.get("/TestFrontEnd/perfil?perfil=admin")
      .then((res) => {
        console.log("Perfil data:", res.data);
        setData(res.data);
      })
      .catch((err) => {
        console.error("Error al obtener perfil:", err);
      });
  }, []);

  const handleListItemClick = (ruta) => {
    // Aquí puedes manejar la navegación a la ruta correspondiente
    console.log("Navegar a:", ruta);
  };
  

  return (
    <Drawer
      variant="permanent"
      open={open}
      sx={{
        width: open ? drawerWidth : 72,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: open ? drawerWidth : 72,
          bgcolor: "primary.main",
          color: "white",
          overflowX: "hidden",
          transition: "width 0.3s",
        },
      }}
    >
      <Box sx={{ display: "flex", justifyContent: open ? "flex-end" : "center", p: 1 }}>
        <IconButton onClick={toggleDrawer} sx={{ color: "white" }}>
         {open ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
      </Box>

      <List>
        {data && data.subgrupos?.map(({ id, nombre, ruta }) => (
          <ListItem key={id} disablePadding sx={{ display: "block" }}>
            <ListItemButton
              sx={{
                minHeight: 48,
                justifyContent: open ? "initial" : "center",
                px: 2.5,
              }}
              onClick={() => handleListItemClick(ruta)}
            >
              {/* <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: open ? 2 : "auto",
                  justifyContent: "center",
                  color: "white",
                }}
              >
                {icon}
              </ListItemIcon> */}
              <ListItemText primary={nombre} sx={{ opacity: open ? 1 : 0 }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}