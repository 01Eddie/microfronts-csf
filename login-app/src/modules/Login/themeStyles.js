export const loginStyles = {
    root: {
      display: "flex",
      flexDirection: { xs: "column", md: "row" },
      height: "100vh",
    },
  
    left: {
      flex: 1,
      bgcolor: "primary.main",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      color: "white",
      p: 4,
      textAlign: "center",
    },
  
    right: {
      flex: 1,
      backgroundImage: {
        xs: "none",
        md: `url('/slider-login.jpg')`,
      },
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      p: 4,
    },
  
    paper: {
      width: "100%",
      maxWidth: 400,
      p: { xs: 3, md: 4 },
      borderRadius: 2,
    },
  
    title: {
      color: "primary.main",
      mb: 1,
      fontWeight: "bold",
    },
  
    subtitle: {
      mb: 3,
      color: "text.secondary",
    },
  
    button: {
      mt: 3,
      bgcolor: "green",
      color: "white",
      "&:hover": { bgcolor: "darkgreen" },
      borderRadius: 8,
    },
  };