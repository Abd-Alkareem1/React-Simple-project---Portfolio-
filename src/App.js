import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/navbar';
import Home from './components/home';
import Skills from './components/skills';
import Project from './components/project';
import Services from './components/services';
import Education from './components/education';
import Experience from './components/experience';
import Testimonials from './components/testimonials';
import Contact from './components/contact';
import Footer from './components/footer';
import './style.css'

function App() {
  return (
    <div> 
    <Navbar/>
    <Home/>
    <Skills/>
    <Project/>
    <Services/> 
    <Education/>
    <Experience/>
    <Testimonials/>
    <Contact/>
    <Footer/>
    </div>
  );
}

export default App;
