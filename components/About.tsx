import React from 'react';
import { useTypewriter } from '../hooks/useTypewriter';

const About: React.FC = () => {
  const roles = [
    "AI/ML Engineering",
    "Software Development",
    "Software Engineering",
    "Java Development",
    "Full Stack Development"
  ];

  const displayedText = useTypewriter(roles);

  return (
    <section id="about" className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16 reveal">
          <h2 className="text-3xl font-bold text-slate-900">About Me</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          <div className="space-y-4 md:space-y-6 text-slate-600 text-base md:text-lg reveal delay-100 sticky top-24">
            <p>
              I am a motivated and detail-oriented <span className="font-semibold text-slate-900">Junior Software Developer</span> with an exceptional academic track record. I hold <span className="font-semibold text-slate-900">Cum Laude</span> distinctions in my Postgraduate Diploma, Advanced Diploma, and Diploma in Information Technology, all specializing in Software Development.
            </p>
            <p>
              With over a year of hands-on experience in building and maintaining robust software solutions, I am proficient in full-stack development, software design, and debugging. I have practical experience with <span className="font-semibold text-slate-900">Java, Python, Node.js, React.js, and Express.js</span>, as well as Power Apps (Power Fx) and Adobe Experience Manager (AEM).
            </p>
            <p>
              I have a demonstrated ability to write secure, scalable code and deliver high-quality applications through strong analytical and problem-solving skills. I am eager to contribute to innovative development teams and grow within a dynamic tech environment, particularly in <span className="font-semibold text-secondary">{displayedText}</span><span className="animate-pulse text-secondary">|</span>.
            </p>
          </div>

          <div className="bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-sm reveal delay-200 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              Education
            </h3>
            <div className="space-y-8">
              {/* Postgraduate Diploma */}
              <div className="relative pl-6 border-l-4 border-secondary group">
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-secondary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <p className="text-sm text-slate-500 font-medium mb-1">Jan 2025 - Dec 2025</p>
                <h4 className="font-bold text-slate-900 text-lg">Postgraduate Diploma in IT</h4>
                <p className="text-slate-700 font-medium text-sm mb-2">Vaal University of Technology</p>
                <div className="inline-block px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full mb-3">
                  Cum Laude
                </div>
                <p className="text-slate-600 text-sm italic mb-2">Specialization: Software Development</p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  One-year NQF Level 8 programme designed to advance technical expertise and research skills. Covered advanced software engineering, business intelligence, database administration, IT strategy, and research in IT systems.
                </p>
              </div>

              {/* Advanced Diploma */}
              <div className="relative pl-6 border-l-4 border-slate-300 group hover:border-secondary/50 transition-colors">
                 <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-secondary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <p className="text-sm text-slate-500 font-medium mb-1">Jan 2024 - Dec 2024</p>
                <h4 className="font-bold text-slate-900 text-lg">Advanced Diploma in IT</h4>
                <p className="text-slate-700 font-medium text-sm mb-2">Vaal University of Technology</p>
                <div className="inline-block px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full mb-3">
                  Cum Laude
                </div>
                <p className="text-slate-600 text-sm italic mb-2">Specialization: Software Development</p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Focused one-year NQF Level 7 programme enhancing software design, emerging technologies, IT management, and user experience. Emphasized practical problem-solving bridging diploma knowledge and postgraduate study.
                </p>
              </div>

              {/* Diploma */}
              <div className="relative pl-6 border-l-4 border-slate-300 group hover:border-secondary/50 transition-colors">
                 <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-secondary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <p className="text-sm text-slate-500 font-medium mb-1">Jan 2021 - Dec 2023</p>
                <h4 className="font-bold text-slate-900 text-lg">Diploma in IT</h4>
                <p className="text-slate-700 font-medium text-sm mb-2">Vaal University of Technology</p>
                <div className="inline-block px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full mb-3">
                  Cum Laude
                </div>
                <p className="text-slate-600 text-sm italic mb-2">Specialization: Software Development</p>
                <ul className="text-slate-600 text-sm list-disc pl-4 space-y-1">
                  <li>Three-year NQF Level 6 undergraduate programme.</li>
                  <li>Programming, Systems Analysis, Web & Database Development.</li>
                  <li>IT Management and Business Analysis.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;