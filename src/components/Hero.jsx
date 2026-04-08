import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, Phone } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                Available for Opportunities
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight"
            >
              Hi, I'm <span className="text-gradient">Debasis Hasdah</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-400 mb-8 leading-relaxed"
            >
              Entry-level Computer Science student specializing in Software Technology. 
              Passionate about building efficient, user-friendly applications and designing 
              engaging web interfaces. Skilled in <span className="text-white">Java, MySQL, and React</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap justify-center md:justify-start gap-4"
            >
              <a href="#projects" className="btn-primary flex items-center gap-2">
                View My Work <ArrowRight size={18} />
              </a>
              <div className="flex gap-2">
                  <a href="mailto:debasishasdah@gmail.com" className="p-3 glass-card hover:bg-white/10 transition-colors text-slate-400 hover:text-white" title="Email Me">
                  <Mail size={22} />
                  </a>
                  <a href="tel:7978677431" className="p-3 glass-card hover:bg-white/10 transition-colors text-slate-400 hover:text-white" title="Call Me">
                  <Phone size={22} />
                  </a>
                  <a href="https://linkedin.com/in/debasish-hasdah" target="_blank" rel="noopener noreferrer" className="p-3 glass-card hover:bg-white/10 transition-colors text-slate-400 hover:text-white" title="LinkedIn">
                  <Linkedin size={22} />
                  </a>
                  <a href="https://github.com/Debasis-Hasdah" target="_blank" rel="noopener noreferrer" className="p-3 glass-card hover:bg-white/10 transition-colors text-slate-400 hover:text-white" title="GitHub">
                  <Github size={22} />
                  </a>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex-shrink-0 relative group"
          >
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/30 transition-all -z-10" />
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-white/10 overflow-hidden shadow-2xl group-hover:border-primary/50 transition-all duration-500">
              <img 
                src="/profile.jpg" 
                alt="Debasis Hasdah" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                onError={(e) => e.target.src = 'https://api.dicebear.com/7.x/avataaars/svg?seed=debasis'}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
