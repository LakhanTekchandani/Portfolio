import './App.css';
import './PortfolioPolish.css';
import RockScroll from './Components/RockScroll';
import PortfolioVenom from './Components/PortfolioVenom';
import {BrowserRouter} from 'react-router-dom';
import {Routes,Route} from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Projects from './Pages/Projects';
import Resume from './Pages/Resume';
import Footer from './Components/Footer';
import ScrollToTop from "./Components/ScrollToTop";



function App() {
  return (
   <>
   <BrowserRouter>
   <ScrollToTop />
   <RockScroll />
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
