import Header from "./Components/Header";
import { ThemeProvider } from './contexts/ThemeContext';
import {Outlet} from "react-router-dom";

import './App.css';


const App = () => {



  return (
    <>
      
<ThemeProvider> 
  <Header />
  <Outlet/>
  </ThemeProvider>
          
    </>
  )
}

export default App;