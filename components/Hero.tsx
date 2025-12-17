import React from 'react';
import { ArrowRight, Terminal } from 'lucide-react';
import { useTypewriter } from '../hooks/useTypewriter';

const Hero: React.FC = () => {
  const roles = [
    "AI/ML Engineering",
    "Software Development",
    "Software Engineering",
    "Java Development",
    "Full Stack Development"
  ];

  const displayedText = useTypewriter(roles);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-12 md:pt-20 md:pb-10 bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-10 md:gap-8">
        
        {/* Text Content */}
        <div className="w-full md:w-1/2 text-center md:text-left space-y-6 z-10 animate-[fadeInUp_0.8s_ease-out_forwards]">
          <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-secondary/10 text-secondary text-xs sm:text-sm font-semibold mb-2 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards] opacity-0" style={{ animationFillMode: 'forwards' }}>
            <span className="w-2 h-2 rounded-full bg-secondary mr-2 animate-pulse"></span>
            <span className="mr-1">Open to</span>
            <span className="font-bold">{displayedText}</span>
            <span className="animate-pulse">|</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight tracking-tight animate-[fadeInUp_0.8s_ease-out_0.3s_forwards] opacity-0" style={{ animationFillMode: 'forwards' }}>
            Hi, I'm <span className="text-secondary bg-clip-text text-transparent bg-gradient-to-r from-secondary to-accent">Ntlemo Durksie</span>
          </h1>
          
          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-slate-700 animate-[fadeInUp_0.8s_ease-out_0.4s_forwards] opacity-0" style={{ animationFillMode: 'forwards' }}>
            Software Developer | Aspiring Java Developer & AI Engineer
          </h2>
          
          <p className="text-sm sm:text-base md:text-lg text-slate-600 max-w-xl mx-auto md:mx-0 leading-relaxed animate-[fadeInUp_0.8s_ease-out_0.5s_forwards] opacity-0" style={{ animationFillMode: 'forwards' }}>
            Passionate about building scalable backend systems and intelligent AI-driven solutions. Skilled in Java, Spring, Python, Node.js, and modern AI technologies, with additional experience in React for building dynamic front-end interfaces. Strong focus on clean architecture, problem-solving, and high-quality engineering practices. Driven to create impactful, efficient, and future-ready applications that blend traditional software engineering with emerging intelligent technologies.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4 animate-[fadeInUp_0.8s_ease-out_0.6s_forwards] opacity-0" style={{ animationFillMode: 'forwards' }}>
            <a 
              href="#projects" 
              onClick={(e) => handleScroll(e, '#projects')}
              className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-sm sm:text-base font-medium rounded-md text-white bg-primary hover:bg-slate-800 transition-all shadow-lg hover:shadow-primary/30 hover:-translate-y-1"
            >
              View Projects
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact" 
              onClick={(e) => handleScroll(e, '#contact')}
              className="inline-flex justify-center items-center px-6 py-3 border border-slate-300 text-sm sm:text-base font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 transition-all shadow-sm hover:shadow-md hover:-translate-y-1"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Image Content */}
        <div className="w-full md:w-1/2 flex justify-center animate-[fadeInUp_1s_ease-out_0.4s_forwards] opacity-0" style={{ animationFillMode: 'forwards' }}>
          <div className="relative w-64 h-[22rem] sm:w-72 sm:h-[26rem] md:w-80 md:h-[30rem] lg:h-[32rem]">
            {/* Abstract Background Shapes */}
            <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-yellow-400/20 rounded-full blur-2xl animate-pulse"></div>
            <div className="absolute bottom-0 left-0 -ml-4 -mb-4 w-32 h-32 bg-secondary/20 rounded-full blur-2xl animate-pulse delay-700"></div>
            <div className="absolute inset-0 bg-gradient-to-tr from-secondary to-accent rounded-2xl opacity-20 blur-xl transform rotate-3 scale-105"></div>
            
            {/* Main Image */}
            <img 
              src="https://media.licdn.com/dms/image/v2/D5603AQGDaHzYCChIvQ/profile-displayphoto-crop_800_800/B56ZpKQw.kH8AI-/0/1762182503610?e=1767225600&v=beta&t=jncJHqw8KxiNQMUR0kXg3TOy4-uKq2QxJWeCPspdYiM"
              onError={(e) => {
                const target = e.currentTarget;
                target.src = "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800";
                target.onerror = null;
              }}
              alt="Ntlemo Durksie" 
              className="relative w-full h-full object-cover object-top rounded-2xl shadow-2xl border-4 border-white transition-transform duration-500 hover:scale-[1.02] z-10"
            />
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-4 sm:-left-12 bg-white p-3 sm:p-4 rounded-lg shadow-xl border border-slate-100 flex items-center gap-3 z-20 animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="bg-green-100 p-2 rounded-full text-green-600">
                <Terminal size={20} className="sm:w-6 sm:h-6" />
              </div>
              <div>
                <p className="text-[10px] sm:text-xs text-slate-500 font-semibold uppercase">Current Role</p>
                <p className="text-xs sm:text-sm font-bold text-slate-800">Java Developer @ FNB</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;