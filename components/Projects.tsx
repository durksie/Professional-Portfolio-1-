import React from 'react';
import { ExternalLink, Github, Tag } from 'lucide-react';
import { Project } from '../types';

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      title: "Mzansi Market AI",
      description: "Full end-to-end AI e-commerce solution integrating Language, Vision, and Data AI. Features cultural RAG analysis, image verification, and voice accessibility for South African artisans.",
      tags: ["Next.js 14", "React 19", "Vercel AI SDK", "Redis", "HuggingFace"],
      type: "AI/ML Concept",
      link: "https://mzansimarket2.vercel.app/"
    },
    {
      title: "SentimentSphere",
      description: "Interactive dashboard for analyzing emotional tone in text. Features multi-class sentiment classification, keyword highlighting, comparative analysis, and data visualization using advanced NLP models.",
      tags: ["React", "NLP", "Sentiment Analysis", "Data Visualization", "API Integration"],
      type: "AI/ML Concept",
      link: "https://sentimentsphere22.vercel.app/"
    },
    {
      title: "AI Resume Builder",
      description: "Intelligent, fully automated resume creation platform. Generates professional, ATS-friendly resumes using Generative AI with features for keyword optimization, ATS compatibility checks, and multi-format exports.",
      tags: ["React", "Generative AI", "Prompt Engineering", "Tailwind CSS", "Local Storage"],
      type: "AI/ML Concept",
      link: "https://cvgeneration-rho.vercel.app/"
    },
    {
      title: "Bias Audit Report: Income Prediction Fairness Analysis",
      description: "Comprehensive bias audit on the UCI Adult Census Income dataset. Identifies and mitigates fairness issues using demographic analysis, fairness metrics, and algorithmic mitigation techniques.",
      tags: ["Python", "Pandas", "Scikit-learn", "AI Ethics", "Jupyter"],
      type: "AI/ML Concept",
      github: "https://github.com/durksie/bias-audit-report"
    },
    {
      title: "Voucher Generation System",
      description: "Backend & frontend system for generating, redeeming, and managing vouchers with secure APIs and status tracking.",
      tags: ["Node.js", "Express", "React", "MySQL"],
      type: "Professional",
      github: "https://github.com/durksie/Voucher-Management-System-phase2"
    },
    {
      title: "Project Management Dashboard",
      description: "Modern dashboard for tasks, events, projects, and analytics using local storage for persistence.",
      tags: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
      type: "Personal",
      github: "https://github.com/durksie/PROJECT-MANAGEMENT-DASHBOARD-Phase2",
      link: "https://dashboard2-smoky-nu.vercel.app"
    },
    {
      title: "ClubBraids by Theodore",
      description: "Responsive hair-braiding business website with services, pricing, and gallery sections.",
      tags: ["HTML", "CSS", "JavaScript", "Firebase"],
      type: "Professional",
      github: "https://github.com/durksie/ClubBraids-website",
      link: "https://durksie.github.io/ClubBraids-website/"
    },
    {
      title: "Modern Fintech Dashboard",
      description: "Fintech dashboard with secure login, real-time account views, transactions, analytics, and monorepo architecture.",
      tags: ["Node.js", "React", "Monorepo", "MySQL"],
      type: "Professional",
      github: "https://github.com/durksie/Fintech-Dashboard"
    },
    {
      title: "Personal Portfolio",
      description: "Modern responsive portfolio showcasing projects, skills, and experience with smooth animations and dark theme.",
      tags: ["HTML", "CSS", "JavaScript"],
      type: "Personal",
      github: "https://github.com/durksie/portfolio",
      link: "https://durksie.github.io/portfolio/"
    }
  ];

  return (
    <section id="projects" className="py-12 md:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16 reveal">
          <h2 className="text-3xl font-bold text-slate-900">Featured Projects</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-slate-600">
             A selection of my recent work in Full Stack Development and Fintech systems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="reveal bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col group hover:-translate-y-2"
              style={{ transitionDelay: `${(index % 3) * 100}ms` }}
            >
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-md ${
                      project.type === 'AI/ML Concept' 
                        ? 'bg-purple-100 text-purple-700' 
                        : project.type === 'Professional' 
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-green-50 text-green-700'
                    }`}>
                      {project.type}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 mt-3 group-hover:text-secondary transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>
                
                <p className="text-slate-600 mb-6 flex-1 leading-relaxed text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="inline-flex items-center text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                      <Tag size={10} className="mr-1.5" />
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 pt-4 border-t border-slate-100 mt-auto">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
                      <Github size={16} className="mr-2" />
                      Code
                    </a>
                  )}
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center text-sm font-medium text-secondary hover:text-blue-600 transition-colors">
                      <ExternalLink size={16} className="mr-2" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;