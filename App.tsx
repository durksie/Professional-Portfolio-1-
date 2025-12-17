import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import ExperienceSection from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ChatBot from './components/ChatBot';

function App() {
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Optional: Stop observing once revealed
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-secondary/30">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <ExperienceSection />
        <Projects />
        <Contact />
      </main>
      
      <ChatBot />

      <footer className="bg-slate-900 text-slate-300 py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4 md:gap-0">
          <p className="text-sm">
            © {new Date().getFullYear()} Ntlemo Durksie. All rights reserved.
          </p>
          <p className="text-sm flex flex-col sm:flex-row items-center gap-2">
            <span>Built with React</span>
            <span className="hidden sm:inline text-secondary">&bull;</span>
            <span>Tailwind CSS</span>
            <span className="hidden sm:inline text-secondary">&bull;</span>
            <span>TypeScript</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;