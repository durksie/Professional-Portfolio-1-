import React from 'react';
import { Code2, Database, Layout, Server, Cpu, Wrench, Users } from 'lucide-react';
import { SkillCategory } from '../types';

const Skills: React.FC = () => {
  const categories: SkillCategory[] = [
    {
      title: "Languages",
      icon: Code2,
      skills: ["Java", "Python", "JavaScript (ES6+)", "TypeScript", "SQL", "PHP", "VB.Net"]
    },
    {
      title: "Frameworks & Libraries",
      icon: Layout,
      skills: ["Spring Boot", "React.js", "Express.js", "Node.js", "Tailwind CSS", "Hibernate"]
    },
    {
      title: "Tools & Platforms",
      icon: Wrench,
      skills: ["Git & GitHub", "Webflow", "Power Apps", "Adobe Experience Manager", "Postman", "Docker"]
    },
    {
      title: "Core Competencies",
      icon: Server,
      skills: ["REST API Development", "Backend Optimization", "Database Design", "Clean Architecture", "SDLC"]
    },
    {
      title: "AI & Data",
      icon: Cpu,
      skills: ["Python for Data Science", "Automation Scripting", "API Integration", "Basic ML Concepts", "Pandas/NumPy"]
    },
    {
      title: "Professional Skills",
      icon: Users,
      skills: ["Agile Methodologies", "Problem Solving", "Team Collaboration", "Communication", "Time Management", "Critical Thinking", "Innovation"]
    }
  ];

  return (
    <section id="skills" className="py-12 md:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16 reveal">
          <h2 className="text-3xl font-bold text-slate-900">Technical Arsenal</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-sm md:text-base">
            A comprehensive toolkit that bridges traditional enterprise development with modern web and AI technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <div 
              key={index} 
              className={`reveal bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-slate-50 text-secondary rounded-lg border border-slate-100">
                  <category.icon size={24} />
                </div>
                <h3 className="font-bold text-lg text-slate-900">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="px-3 py-1 bg-slate-50 text-slate-600 text-sm font-medium rounded-full border border-slate-200 hover:border-secondary hover:text-secondary transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;