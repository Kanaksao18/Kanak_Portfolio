import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Smartphone, Layout, Cpu, Globe } from 'lucide-react';

const About = () => {
  const storyPoints = [
    {
      icon: <Code className="w-6 h-6 text-primary" />,
      title: "Problem Solver First",
      description: "My engineering journey started with a curiosity for how things work under the hood. Today, I focus on building systems that solve real-world user pain points."
    },
    {
      icon: <Smartphone className="w-6 h-6 text-purple-400" />,
      title: "Full-Stack Versatility",
      description: "From designing high-performance Android UIs with Jetpack Compose to orchestrating robust Spring Boot microservices."
    },
    {
      icon: <Database className="w-6 h-6 text-blue-400" />,
      title: "Data-Driven Logic",
      description: "Experienced in managing complex data relations across MongoDB, PostgreSQL, and SQLite, ensuring data integrity and performance."
    }
  ];

  return (
    <section id="about" className="py-24 px-6 bg-dark-lighter/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8 italic">
              Driven by <span className="text-primary italic">Innovation</span>,<br />
              Defined by <span className="text-white italic">Execution.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              I am a B.Tech Computer Science student with a deep passion for the full-stack development lifecycle. I don't just write code; I craft digital experiences that are scalable, secure, and user-centric.
            </p>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Whether it's optimizing a React application for lightning-fast delivery or building a secure Mobile Device Management system, I thrive on tackling technical challenges that push the boundaries of modern technology.
            </p>
            
            <div className="flex gap-4">
              <div className="glass px-6 py-4 rounded-2xl flex flex-col">
                <span className="text-2xl font-bold text-primary">8.18</span>
                <span className="text-xs text-gray-500 uppercase tracking-widest">B.Tech CGPA</span>
              </div>
              <div className="glass px-6 py-4 rounded-2xl flex flex-col">
                <span className="text-2xl font-bold text-purple-400">500+</span>
                <span className="text-xs text-gray-500 uppercase tracking-widest">DSA Solved</span>
              </div>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-1 gap-6">
            {storyPoints.map((point, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass p-8 flex items-start gap-6 group hover:border-primary/40 transition-all duration-300"
              >
                <div className="p-3 bg-dark rounded-xl group-hover:scale-110 transition-transform">
                  {point.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{point.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {point.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
