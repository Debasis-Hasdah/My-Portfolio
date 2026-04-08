import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, Users, Sparkles } from 'lucide-react';

const Contact = () => {
  const softSkills = ['Communication', 'Teamwork', 'Problem solving'];

  return (
    <section id="contact" className="py-20 bg-background relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <h2 className="section-title">
          Get In <span className="text-gradient">Touch</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side: Contact Info & Soft Skills */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              I'm always open to discussing new projects, creative ideas or 
              opportunities to be part of your visions. Feel free to reach out!
            </p>

            <div className="space-y-6 mb-12">
                <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-all">
                        <Mail size={24} />
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Email</p>
                        <a href="mailto:debasishasdah@gmail.com" className="text-slate-200 hover:text-primary transition-colors font-medium">debasishasdah@gmail.com</a>
                    </div>
                </div>
                <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-all">
                        <Phone size={24} />
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Phone</p>
                        <a href="tel:7978677431" className="text-slate-200 hover:text-primary transition-colors font-medium">+91 7978677431</a>
                    </div>
                </div>
                <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-all">
                        <MapPin size={24} />
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Location</p>
                        <p className="text-slate-200 font-medium">Bhubaneswar, Odisha, India</p>
                    </div>
                </div>
            </div>

            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Sparkles size={20} className="text-secondary" />
                Soft Skills
            </h3>
            <div className="flex flex-wrap gap-3">
                {softSkills.map((skill) => (
                    <div key={skill} className="px-4 py-2 glass-card flex items-center gap-2 text-sm text-slate-300">
                        <Users size={16} className="text-secondary/60" />
                        {skill}
                    </div>
                ))}
            </div>
          </motion.div>

          {/* Right Side: Contact Form Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-8"
          >
            <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Name</label>
                        <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary/50 transition-colors text-slate-200" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Email</label>
                        <input type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary/50 transition-colors text-slate-200" placeholder="john@example.com" />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Subject</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary/50 transition-colors text-slate-200" placeholder="Hello!" />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Message</label>
                    <textarea rows="4" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary/50 transition-colors text-slate-200 resize-none" placeholder="Your message here..."></textarea>
                </div>
                <button type="button" className="btn-primary w-full flex items-center justify-center gap-2 py-4">
                    Send Message <Send size={18} />
                </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
