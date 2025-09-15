import { useState } from "react";
import { useRouter } from "next/router";
import api from "@/common/lib/api";
import { Box, Button, Paper, TextField, Typography, useMediaQuery, useTheme } from "@mui/material";
import { loginStyles } from "./themeStyles"; 

const LoginModule = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md")); // móvil/tablet

    const [usuario, setUsuario] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [error, setError] = useState(null);
    const router = useRouter();
  
    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        const res = await api.post("/Auth", {
          usuario,
          contrasena,
        });
        const token = res.data.rows.token;
        console.log("Token recibido: ", token);
        localStorage.setItem("authToken", token);
  
        router.push("/Dashboard");
      } catch (err) {
        console.error(err);
        setError("Usuario o contraseña inválidos");
      }
    };

    return (
      <Box sx={loginStyles.root}>
      <Box sx={loginStyles.left}>
        <img src="/nuevo-logo-san-felipe-final.svg" alt="Logo" width="220" />
        <Typography variant={isMobile ? "h4" : "h3"} fontWeight="bold" gutterBottom>
          Bienvenido
        </Typography>
        <Typography
          variant={isMobile ? "body1" : "h6"}
          maxWidth="400px"
          sx={{ lineHeight: 1.5 }}
        >
          En Clínica San Felipe te vamos a cuidar
        </Typography>
      </Box>


      <Box sx={loginStyles.right}>
        <Paper
          elevation={6}
          sx={loginStyles.paper}
        >
          <Typography
            variant="h5"
            fontWeight="bold"
            sx={loginStyles.title}
          >
            Iniciar Sesión
          </Typography>
          <Typography variant="body2" sx={loginStyles.subtitle}>
            Inicie sesión para acceder a la historia clínica (HCE)
          </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            label="Usuario"
            variant="outlined"
            fullWidth
            margin="normal"
            type="text"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
          />
          <TextField
            label="Contraseña"
            type="password"
            variant="outlined"
            fullWidth
            margin="normal"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            required
          />
          <Button
            variant="contained"
            fullWidth
            sx={loginStyles.button}
            type="submit"
          >
            Ingresar
          </Button>
        </form>
        </Paper>
      </Box>
      {error && <p style={{ color: "red" }}>{error}</p>}
      </Box>
    );
}

export default LoginModule;