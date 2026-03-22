import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { cn } from '../lib/utils';

const ProjectCard = ({ project, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      onClick={onClick}
      className={cn(
        "group relative glass p-6 cursor-pointer border-white/5",
        "hover:border-primary/40 hover:shadow-xl transition-all duration-300"
      )}
    >
      <div className={cn(
        "absolute top-4 right-4 p-2 bg-dark rounded-full opacity-0",
        "group-hover:opacity-100 group-hover:bg-primary/20 transition-all duration-300"
      )}>
        <ArrowUpRight className="w-4 h-4 text-primary" />
      </div>

      <div className="mb-6 flex items-center justify-between">
        <div className="p-3 bg-primary/10 rounded-xl text-primary flex items-center justify-center">
          {project.icon}
        </div>
        <div className="flex gap-2">
          <Github className="w-4 h-4 text-gray-500 hover:text-white transition-colors" />
          <ExternalLink className="w-4 h-4 text-gray-500 hover:text-white transition-colors" />
        </div>
      </div>

      <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
        {project.title}
      </h3>
      <p className="text-gray-400 text-sm mb-6 leading-relaxed line-clamp-3">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tech.slice(0, 3).map((t) => (
          <span key={t} className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-[10px] uppercase tracking-wider text-gray-500 font-mono">
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
