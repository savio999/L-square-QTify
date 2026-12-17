import { ThemeProvider } from '@mui/material/styles';
import theme from "./theme";
import './App.css'
import { CssBaseline } from '@mui/material';
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Sections from './components/Section/Sections';
import Search from './components/Search/Search';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline>
        <Navbar/>
        <Hero />
        <Sections />
      </CssBaseline>
    </ThemeProvider>
  )
}

export default App
