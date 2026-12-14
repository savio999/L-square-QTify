import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  cssVariables: true,
  
  palette: {
    primary: {
      main: "#34C94B",
    },
    secondary: {
      main: "#FFF",
    },
    common: {
      black: "#121212",
    },
  },
  typography: {
    fontFamily: "Poppins, sans-serif",
  },
});

export default theme;
