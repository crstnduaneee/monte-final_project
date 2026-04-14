import React from 'react';
import './index.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="dark bg-gray-900 text-white min-h-screen">

      <Navbar />
      <Hero />

      <main className="max-w-5xl mx-auto p-6 space-y-6">
        <AboutMe />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>

    </div>
  );
}

export default App;