import React from 'react';
import { Briefcase } from 'lucide-react';
import { Experience } from '../types';

const ExperienceSection: React.FC = () => {
  const history: Experience[] = [
    {
      role: "Java Developer",
      company: "CAPACITI x FNB",
      period: "Oct 2025 - Present",
      type: "work",
      description: [
        "Completed CAPACITI Tech Career Accelerator AI Bootcamp, gaining hands-on experience in AI, Python, and generative tools.",
        "Built multiple AI projects including chatbots, content generators, and AI-powered dashboards using agile sprints.",
        "Developed a professional portfolio with deployed projects, Coursera certifications, and practical experience in collaboration and project delivery."
      ]
    },
    {
      role: "Junior Software Developer",
      company: "Mphoti Consulting",
      period: "Aug 2024 - Sep 2025",
      type: "work",
      description: [
        "Developed and implemented software applications.",
        "Built reusable UI components using Webflow.",
        "Created Power Apps & Power Automate workflows.",
        "Developed Express.js APIs and backend logic.",
        "Integrated third-party APIs.",
        "Debugged backend systems.",
        "Created Python-based booking system.",
        "Worked collaboratively to deliver milestones."
      ]
    },
    {
      role: "WiFi Technician",
      company: "Santa Marita Student Accommodation",
      period: "Jan 2022 - Jun 2023",
      type: "work",
      description: [
        "Installed and maintained WiFi networks.",
        "Troubleshot connectivity issues."
      ]
    }
  ];

  return (
    <section id="experience" className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16 reveal">
          <h2 className="text-3xl font-bold text-slate-900">Professional Journey</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="max-w-3xl mx-auto px-2">
          <div className="relative border-l-2 border-slate-200 ml-3 md:ml-0 space-y-12 pb-2">
            {history.map((item, index) => (
              <div key={index} className="reveal relative pl-8 md:pl-12">
                {/* Timeline Dot */}
                <div className="absolute -left-[9px] top-0 w-5 h-5 rounded-full bg-white border-4 border-secondary shadow-sm transition-transform hover:scale-125"></div>
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <h3 className="text-lg md:text-xl font-bold text-slate-900 flex items-center gap-2">
                    {item.role}
                  </h3>
                  <span className="inline-flex w-fit items-center px-3 py-1 text-xs font-bold tracking-wide text-secondary uppercase bg-blue-50 rounded-full mt-2 sm:mt-0">
                    {item.period}
                  </span>
                </div>
                
                <div className="text-base md:text-lg font-medium text-slate-700 mb-4 flex items-center gap-2">
                  <Briefcase size={16} className="text-slate-400" />
                  {item.company}
                </div>

                <ul className="space-y-2.5">
                  {item.description.map((desc, i) => (
                    <li key={i} className="text-slate-600 text-sm md:text-base flex items-start group">
                      <span className="mr-3 mt-2 w-1.5 h-1.5 bg-slate-300 rounded-full flex-shrink-0 group-hover:bg-secondary transition-colors"></span>
                      <span className="leading-relaxed">{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;