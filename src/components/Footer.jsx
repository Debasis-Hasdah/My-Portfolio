import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="py-12 border-t border-white/5 bg-background">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-center md:text-left">
                        <a href="#home" className="text-2xl font-bold text-gradient tracking-tight mb-2 inline-block">
                            Debasis Hasdah
                        </a>
                        <p className="text-slate-500 text-sm max-w-xs">
                            Building the next generation of web applications with modern technologies.
                        </p>
                    </div>

                    <div className="flex gap-6">
                        <a href="https://github.com/Debasis-Hasdah" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-all">
                            <Github size={20} />
                        </a>
                        <a href="https://www.linkedin.com/in/debasis-hasdah-862004343/" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-all">
                            <Linkedin size={20} />
                        </a>
                        <a href="mailto:debasishasdah@gmail.com" className="p-3 bg-white/5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-all">
                            <Mail size={20} />
                        </a>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 text-xs">
                        © {new Date().getFullYear()} Debasis Hasdah. All rights reserved.
                    </p>
                    
                    <button 
                        onClick={scrollToTop}
                        className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors"
                    >
                        Back to Top 
                        <div className="p-1.5 bg-white/5 rounded-full group-hover:bg-primary/20 group-hover:text-primary transition-all">
                            <ArrowUp size={14} />
                        </div>
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
