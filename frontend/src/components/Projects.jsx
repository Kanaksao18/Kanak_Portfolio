import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const filterTags = ["All", "MERNStack", "SpringBoot", "Android", "AI"];
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = projects.filter(p => {
    if (activeFilter === "All") return true;
    if (activeFilter === "MERNStack") return p.tech.includes("MERN Stack") || p.tech.includes("MERN");
    if (activeFilter === "SpringBoot") return p.tech.includes("Spring Boot");
    if (activeFilter === "Android") return p.tech.includes("Jetpack Compose");
    if (activeFilter === "AI") return p.title.toLowerCase().includes("ai");
    return true;
  });

  return (
    <section id="projects" className="py-24 px-6 bg-dark-lighter/30 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 italic">Case <span className="text-primary italic">Studies</span></h2>
          <p className="text-gray-400 max-w-xl mx-auto">Exploring the technical depth and business impact behind each engineering feat.</p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {filterTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveFilter(tag)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === tag
                ? 'bg-primary text-white shadow-lg shadow-primary/30'
                : 'glass text-gray-400 hover:text-white'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

        <ProjectModal
          project={selectedProject}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
};

export default Projects;
