import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Award, GraduationCap, Trophy } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Full Stack Development Intern",
      company: "Tech Solutions Inc.",
      duration: "June 2025 - Aug 2025",
      description: "Developed and maintained scalable web applications using the MERN stack. Optimized database queries for high-traffic environments.",
      achievements: ["Reduced API response time by 30%", "Implemented secure JWT authentication"]
    },
    {
      title: "Generative AI Specialist (Certification)",
      company: "Infosys Springboard",
      duration: "Aug 2025",
      description: "Mastered Generative AI tools and built solutions with no-code tools and enterprise LLM integrations.",
      achievements: ["Built a custom RAG-based document assistant", "Applied GenAI for automated code reviews"]
    },
    {
      title: "B.Tech Computer Science",
      company: "Lovely Professional University",
      duration: "2023 - Present",
      description: "Focusing on Cloud Computing, DSA, and Full-Stack Engineering. Maintaining a strong CGPA of 8.18.",
      achievements: ["Top 10% in University Hackathon", "Lead Developer for Department Projects"]
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Professional <span className="text-primary italic">Journey</span></h2>
          <p className="text-gray-400 max-w-xl mx-auto">Bridging the gap between academic excellence and industry-standard execution.</p>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass p-8 relative hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-dark rounded-xl text-primary">
                    {idx === 2 ? <GraduationCap /> : <Briefcase />}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{exp.title}</h3>
                    <p className="text-primary/70 font-medium">{exp.company}</p>
                  </div>
                </div>
                <div className="text-sm font-mono text-gray-500 bg-white/5 px-4 py-1 rounded-full">
                  {exp.duration}
                </div>
              </div>
              
              <p className="text-gray-400 mb-6 leading-relaxed max-w-3xl">
                {exp.description}
              </p>
              
              <div className="flex flex-wrap gap-3">
                {exp.achievements.map((ach, aIdx) => (
                  <div key={aIdx} className="flex items-center gap-2 bg-primary/5 border border-primary/20 px-3 py-1 rounded-lg">
                    <Trophy className="w-3 h-3 text-primary" />
                    <span className="text-xs font-semibold text-gray-300">{ach}</span>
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

export default Experience;
