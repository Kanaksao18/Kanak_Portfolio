import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Globe, Shield, Terminal, Zap, Code2, Database, Smartphone } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Engineering",
      icon: <Code2 className="w-5 h-5 text-primary" />,
      skills: [
        { name: "React.js", proof: "Portfolio Rebalancer UI" },
        { name: "TailwindCSS", proof: "Premium Portfolio Styling" },
        { name: "Jetpack Compose", proof: "MDM Mobile UI" },
        { name: "Vite/Redux", proof: "State Management & Build" }
      ]
    },
    {
      title: "Backend & Systems",
      icon: <Database className="w-5 h-5 text-purple-400" />,
      skills: [
        { name: "Spring Boot", proof: "MDM Dashboard API" },
        { name: "Node/Express", proof: "Home AI Project Backend" },
        { name: "Java Full Stack", proof: "Library Management System" },
        { name: "Rest APIs", proof: "Secure Auth Implementations" }
      ]
    },
    {
      title: "Databases & AI",
      icon: <Globe className="w-5 h-5 text-blue-400" />,
      skills: [
        { name: "MongoDB", proof: "Sikkim Monastery App" },
        { name: "PostgreSQL", proof: "Enterprise Data Handling" },
        { name: "SQLite", proof: "Local Device Registry" },
        { name: "Generative AI", proof: "GenAI Apps & RAG" }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Core <span className="text-primary italic">Expertise</span></h2>
          <p className="text-gray-400 max-w-xl mx-auto">I specialize in several high-demand technical areas, consistently delivering high-quality, production-ready code.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass p-8 flex flex-col group hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-2 bg-dark rounded-lg group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold">{category.title}</h3>
              </div>
              
              <div className="space-y-6 flex-grow">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="group/skill">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-gray-200">{skill.name}</span>
                      <CheckCircle className="w-4 h-4 text-green-500 opacity-0 group-hover/skill:opacity-100 transition-opacity" />
                    </div>
                    <div className="flex items-center gap-2 group-hover/skill:pl-1 transition-all">
                      <div className="w-1 h-3 bg-primary rounded-full" />
                      <span className="text-[10px] uppercase tracking-wider text-gray-500 font-mono">
                        Proof: <span className="text-primary/70">{skill.proof}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
