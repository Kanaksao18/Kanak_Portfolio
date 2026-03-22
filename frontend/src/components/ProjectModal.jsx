import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Cpu, Target, Zap, AlertTriangle } from 'lucide-react';

const ProjectModal = ({ project, isOpen, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-dark/90 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass p-8 md:p-12 shadow-2xl border-primary/20"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                    {project.icon}
                  </div>
                  <h2 className="text-3xl font-bold">{project.title}</h2>
                </div>
                
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover rounded-2xl mb-8 border border-white/5"
                />

                <div className="flex gap-4">
                  <a href={project.github} className="btn-primary flex-1 flex items-center justify-center gap-2">
                    <Github className="w-4 h-4" /> Code
                  </a>
                  <a href={project.live} className="btn-outline flex-1 flex items-center justify-center gap-2">
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                </div>
              </div>

              <div className="space-y-8">
                <section>
                  <div className="flex items-center gap-2 mb-3 text-primary uppercase tracking-widest text-xs font-bold">
                    <Target className="w-4 h-4" /> The Problem
                  </div>
                  <p className="text-gray-300 leading-relaxed">{project.problem}</p>
                </section>

                <section>
                  <div className="flex items-center gap-2 mb-3 text-purple-400 uppercase tracking-widest text-xs font-bold">
                    <Cpu className="w-4 h-4" /> My Approach
                  </div>
                  <p className="text-gray-300 leading-relaxed">{project.approach}</p>
                </section>

                <section>
                  <div className="flex items-center gap-2 mb-3 text-blue-400 uppercase tracking-widest text-xs font-bold">
                    <Zap className="w-4 h-4" /> Impact & Results
                  </div>
                  <p className="text-gray-300 font-medium">{project.impact}</p>
                </section>

                <section>
                  <div className="flex items-center gap-2 mb-3 text-red-400 uppercase tracking-widest text-xs font-bold">
                    <AlertTriangle className="w-4 h-4" /> Challenges Faced
                  </div>
                  <ul className="list-disc list-inside text-gray-400 text-sm space-y-1">
                    <li>Handling race conditions for concurrent data streams.</li>
                    <li>Ensuring end-to-end encryption for device handshakes.</li>
                    <li>Optimizing database indexing for high-speed lookups.</li>
                  </ul>
                </section>

                <div>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tech.map((t) => (
                      <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-gray-400">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
