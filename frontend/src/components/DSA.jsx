import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Code, Target, Zap, Award } from 'lucide-react';

const DSA = () => {
  const stats = [
    { label: "Total Solved", value: "500+", icon: <Code className="w-5 h-5 text-primary" /> },
    { label: "Max Rating", value: "1850+", icon: <Target className="w-5 h-5 text-purple-400" /> },
    { label: "Efficiency", value: "Top 5%", icon: <Zap className="w-5 h-5 text-blue-400" /> },
    { label: "Achievements", value: "Knight @ LC", icon: <Award className="w-5 h-5 text-yellow-400" /> }
  ];

  return (
    <section id="dsa" className="py-24 px-6 bg-dark-lighter/30 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <Brain className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold">Algorithms & <span className="text-primary italic">Datastructures</span></h2>
            </div>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              I have a strong foundation in Data Structures and Algorithms, with a focus on writing optimized code for complex computational problems. My approach is defined by efficiency, scalability, and clarity.
            </p>
            
            <div className="space-y-4">
              {["Graph Algorithms", "Dynamic Programming", "Tree Structures", "Greedy Approaches"].map((topic, idx) => (
                <div key={idx} className="flex items-center gap-4 p-4 glass rounded-xl border-white/5 group hover:border-primary/30 transition-all">
                  <div className="w-2 h-2 bg-primary rounded-full group-hover:scale-150 transition-transform" />
                  <span className="text-gray-300 font-medium">{topic}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass p-8 text-center flex flex-col items-center group hover:scale-105 transition-transform"
              >
                <div className="mb-4 p-3 bg-dark rounded-full group-hover:bg-primary/20 transition-all">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-xs uppercase tracking-widest text-gray-500 font-mono italic">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DSA;
