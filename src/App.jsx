import { ThemeProvider } from '@mui/material/styles';
import theme from "./theme";
import './App.css'
import { CssBaseline } from '@mui/material';
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Album from './components/Album/Album';
import Section from './components/Section/Section';
import MyCollapse from './components/Section/Collpase';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline>
        <Navbar/>
        <Hero />
        <Section  title="Top Albums"/>
      </CssBaseline>
    </ThemeProvider>
  )
}

export default App
