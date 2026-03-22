import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Terminal } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="max-w-7xl mx-auto px-6 z-10 flex flex-col md:flex-row items-center gap-16">
        
        {/* Left Side: Content */}
        <div className="flex-1 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3 py-1 glass rounded-full mb-6 border-primary/20"
          >
            <Terminal className="w-4 h-4 text-primary" />
            <span className="text-xs font-mono text-gray-300">Available for Opportunities</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-7xl font-bold mb-6 tracking-tight leading-tight"
          >
            Hi, I'm <span className="bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent italic">Full-Stack Engineer.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed mx-auto md:mx-0"
          >
            B.Tech student specialized in building high-performance <span className="text-white">Full-Stack</span> applications with MERN, Java, and Android. Focused on turning complex logic into seamless digital products.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
          >
            <button className="btn-primary flex items-center gap-2 group">
              View My Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="btn-outline flex items-center gap-2 group text-white">
              Download CV
              <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Right Side: Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative group"
        >
          {/* Animated Glow Wrapper */}
          <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-2xl group-hover:bg-primary/40 transition-all duration-500 scale-95" />
          
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden glass border-primary/20 shadow-2xl">
            <img
              src="/profile.png"
              alt="Profile"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Floating Badge (Bonus) */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-4 -right-4 glass px-4 py-2 rounded-xl flex items-center gap-2 border-primary/40"
          >
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider">Solving Probs</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Tech Stack Pills (Now Responsive at the bottom) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute bottom-10 left-0 w-full flex flex-wrap justify-center gap-4 text-sm font-mono text-gray-500 px-6"
      >
        {['React', 'Node.js', 'Spring Boot', 'Jetpack Compose', 'PostgreSQL', 'MongoDB'].map((tech) => (
          <span key={tech} className="px-4 py-1 border border-white/5 rounded-full hover:border-primary/50 transition-colors cursor-default whitespace-nowrap">
            {tech}
          </span>
        ))}
      </motion.div>
    </section>
  );
};

export default Hero;
