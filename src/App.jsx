import { ThemeProvider } from '@mui/material/styles';
import theme from "./theme";
import './App.css'
import { CssBaseline } from '@mui/material';
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Sections from './components/Section/Sections';
import {useState} from "react";
import { PageLoader } from "./components/Loader/PageLoader";

function App() {
  const [loading, setLoading] = useState(true);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline>
        { loading ?  
          (
            <PageLoader isViewable={loading} />
          )
         : (
            <>
              <Navbar/>
              <Hero />              
            </>
          )
        }
        <Sections setLoading={setLoading} loading={loading}/>
      </CssBaseline>
    </ThemeProvider>
  )
}

export default App
