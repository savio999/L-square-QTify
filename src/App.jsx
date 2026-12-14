import { ThemeProvider } from '@mui/material/styles';
import theme from "./theme";
import './App.css'
import { CssBaseline } from '@mui/material';
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline>
        <Navbar/>
        <Hero />
      </CssBaseline>
    </ThemeProvider>
  )
}

export default App
