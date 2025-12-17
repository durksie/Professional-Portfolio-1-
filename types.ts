import { LucideIcon } from "lucide-react";

export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
  type: 'Professional' | 'Personal' | 'AI/ML Concept';
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
  type: 'work' | 'education';
}

export interface SkillCategory {
  title: string;
  skills: string[];
  icon: LucideIcon;
}