import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Code, Server, Database } from 'lucide-react';

const ProjectCard = ({ title, description, date, tags, metrics, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="group relative glass-card p-8 flex flex-col h-full hover:border-primary/30 transition-all"
  >
    <div className="flex justify-between items-start mb-6">
      <div className="flex gap-2">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
          <Code size={20} />
        </div>
      </div>
      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{date}</span>
    </div>

    <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{title}</h3>
    <p className="text-slate-400 mb-6 leading-relaxed flex-grow">
      {description}
    </p>

    <div className="space-y-4">
      {metrics && (
        <div className="grid grid-cols-1 gap-3 mb-6">
          {metrics.map((metric, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-slate-300 bg-white/5 p-2 rounded-lg">
              <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
              {metric}
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map((tag) => (
          <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-slate-500 bg-white/5 px-2 py-1 rounded">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-4 pt-4 border-t border-white/5">
        <button className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
          <Github size={18} /> Code
        </button>
        <button className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
          <ExternalLink size={18} /> Live Demo
        </button>
      </div>
    </div>
  </motion.div>
);

const Projects = () => {
  const projects = [
    {
      title: 'Mentoring Application',
      date: 'AUG 2025',
      description: 'Built a modular ERP for 200+ students with role-based dashboards focusing on academic tracking and administration.',
      metrics: [
        'Streamlined data tracking & semester automation',
        'Reduced manual effort by 40%',
        'Optimized backend queries for performance'
      ],
      tags: ['ReactJS', 'Spring Boot', 'MySQL', 'ERP'],
      delay: 0.1,
    },
    {
      title: 'Coding Platform',
      date: 'JAN 2025',
      description: 'A comprehensive practice platform for developers to sharpen their coding skills through challenges and real-time execution.',
      metrics: [
        'Built a custom web-based code editor',
        'Implemented real-time code execution with multiple languages',
        'Integrated a global leaderboard and tracking'
      ],
      tags: ['React', 'Node.js', 'Express', 'Monaco Editor'],
      delay: 0.3,
    },
  ];

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="section-title">
          Featured <span className="text-gradient">Projects</span>
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
