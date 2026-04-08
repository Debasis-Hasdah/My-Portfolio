import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, BookOpen } from 'lucide-react';

const EducationItem = ({ title, institution, date, description, type, gpa, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="relative pl-8 pb-12 last:pb-0 group"
  >
    {/* Timeline Line */}
    <div className="absolute left-0 top-0 h-full w-px bg-white/10 group-last:h-2" />
    
    {/* Timeline Dot */}
    <div className="absolute left-[-4px] top-0 w-2 h-2 rounded-full bg-primary border-4 border-background ring-4 ring-primary/20" />

    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
      <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{title}</h3>
      <span className="flex items-center gap-2 text-sm text-slate-500 font-medium">
        <Calendar size={14} /> {date}
      </span>
    </div>
    
    <div className="text-primary/90 font-medium mb-3 flex items-center gap-2">
      <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
      {institution}
    </div>

    {gpa && (
      <div className="inline-block px-3 py-1 bg-white/5 rounded-lg border border-white/10 text-xs font-bold text-secondary mb-4 uppercase tracking-wider">
        Scored: {gpa}
      </div>
    )}

    {description && (
      <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
        {description}
      </p>
    )}
  </motion.div>
);

const Education = () => {
  const education = [
    {
      title: 'Bachelor of Technology in Computer Science and Engineering',
      institution: 'Centurion University of Technology and Management',
      date: '2022-present',
      gpa: 'Current CGPA: 8.69',
      description: 'Specializing in Software Technology with a focus on modern web development and system design.',
      delay: 0.1,
    },
    {
      title: 'Higher Secondary Education (Science)',
      institution: 'Gonasika Higher Secondary School',
      date: '2020-2022',
      gpa: 'Percentage: 75%',
      delay: 0.2,
    },
    {
      title: 'Matriculation',
      institution: 'Saraswati Shishu Vidya Mandir',
      date: '2020',
      gpa: 'Percentage: 64%',
      delay: 0.3,
    },
  ];

  const certifications = [
    { name: 'Java Full Stack Development', issuer: 'Wipro Talent-Next' },
    { name: 'Data Structures & Algorithms', issuer: 'GeeksforGeeks' },
    { name: 'Young Professional', issuer: 'TCS iON Career Edge' },
  ];

  return (
    <section id="education" className="py-20 bg-background/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          <div className="lg:col-span-2">
            <h2 className="section-title">
              My <span className="text-gradient">Education</span>
            </h2>
            <div className="mt-8">
              {education.map((item, index) => (
                <EducationItem key={index} {...item} />
              ))}
            </div>
          </div>

          <div>
            <h2 className="section-title">
              <span className="text-gradient">Certifications</span>
            </h2>
            <div className="mt-8 space-y-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  className="glass-card p-5 group hover:border-secondary/30 transition-all"
                >
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform shrink-0">
                      <Award size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-200 group-hover:text-secondary transition-colors">{cert.name}</h4>
                      <p className="text-sm text-slate-500 mt-1">{cert.issuer}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Education;
