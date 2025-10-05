import React from 'react'
// import 'Index.css'
import Home from './Pages/Home';
import About from './Pages/About';
import Services from './Pages/Services';
import Contact from './Pages/ContactUS';
import Navbar from './Components/Shared/Navbar';
import Footer from './Components/Shared/Footer';
import {BrowserRouter, Routes,Route} from "react-router-dom";
export default function App() {
  return (
  <BrowserRouter>
  <Navbar/>
  <Routes>
    <Route path="/Home" element={<Home/>}/>
    <Route path="/About" element={<About/>}/>
    <Route path="/Services" element={<Services/>}/> 
    <Route path="/Contact" element={<Contact/>}/> 
    <Route path="*" element={<h1>Page Not Found Network error try later again</h1>}/> 
  </Routes>
  <Footer/>
  </BrowserRouter>
  );
}
