import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Settings, BookOpen } from 'lucide-react';

const SkillCard = ({ title, skills, icon: Icon, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="glass-card p-6"
  >
    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span
          key={skill}
          className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-slate-300"
        >
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
);

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming & Web',
      icon: Code2,
      skills: ['Java', 'HTML', 'CSS', 'SQL', 'JavaScript'],
      delay: 0.1,
    },
    {
      title: 'Frameworks',
      icon: Layout,
      skills: ['ReactJS', 'Spring Boot'],
      delay: 0.2,
    },
    {
      title: 'Tools',
      icon: Settings,
      skills: ['VS Code', 'Spring Tool Suite', 'MySQL', 'IntelliJ', 'Figma'],
      delay: 0.3,
    },
    {
      title: 'Concepts',
      icon: BookOpen,
      skills: ['Object-Oriented Programming (OOP)', 'Data Structure'],
      delay: 0.4,
    },
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="section-title">
          Technical <span className="text-gradient">Skills</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category) => (
            <SkillCard key={category.title} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
