import './App.css';
import PortfolioVenom from './Components/PortfolioVenom';
import {BrowserRouter} from 'react-router-dom';
import {Routes,Route} from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Projects from './Pages/Projects';
import Resume from './Pages/Resume';
import Footer from './Components/Footer';
import Halcyon from "./Components/Halcyon";
import ScrollToTop from "./Components/ScrollToTop";


const ACID_LIME_COLORS = ["#050604", "#101804", "#365900", "#BFFF00"];

function App() {
  return (
   <>
   <div className="bg-wrapper">
    <Halcyon
      preset="Acid Lime"
      colors={ACID_LIME_COLORS}
      speed={1}
      scale={1.6}
      warp={2.2}
      grain={0.035}
    />
  </div>
   <BrowserRouter>
   <ScrollToTop />
   <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/about' element={<About/>}/>
    <Route path='/contact' element={<Contact/>}/>
    <Route path='/projects' element={<Projects/>}/>
    <Route path='/resume' element={<Resume/>}/>
    <Route path='/footer' element={<Footer/>}/>
   </Routes>
   </BrowserRouter>
   <PortfolioVenom />
   </>
  );
}

export default App;
