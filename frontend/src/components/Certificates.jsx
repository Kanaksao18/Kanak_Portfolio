import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck } from 'lucide-react';

const Certificates = () => {
  const certs = [
    {
      title: "Master Generative AI & Tools",
      issuer: "Infosys Springboard",
      date: "Aug 2025",
      link: "#",
      tags: ["AI", "GenAI"]
    },
    {
      title: "Build GenAI Apps (No-Code)",
      issuer: "Infosys Springboard",
      date: "Aug 2025",
      link: "#",
      tags: ["No-Code", "AI Solutions"]
    },
    {
      title: "Cloud Computing",
      issuer: "NPTEL",
      date: "Apr 2024",
      link: "#",
      tags: ["Cloud", "Infrastructure"]
    },
    {
      title: "Intro to Front-End Dev",
      issuer: "Coursera",
      date: "Jan 2024",
      link: "#",
      tags: ["Frontend", "HTML/CSS"]
    }
  ];

  return (
    <section id="certificates" className="py-24 px-6 bg-dark-lighter/30 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 italic">Official <span className="text-primary italic">Credentials</span></h2>
          <p className="text-gray-400 max-w-xl mx-auto">Validated expertise from industry leaders and academic institutions.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass p-6 group hover:border-primary/40 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                <ShieldCheck className="w-16 h-16 text-primary" />
              </div>
              
              <div className="mb-6 p-3 bg-primary/10 rounded-xl text-primary w-fit">
                <Award className="w-6 h-6" />
              </div>
              
              <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors leading-tight">
                {cert.title}
              </h3>
              <p className="text-xs font-mono text-gray-500 mb-4 uppercase tracking-widest">{cert.issuer} • {cert.date}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {cert.tags.map(tag => (
                  <span key={tag} className="text-[10px] bg-white/5 px-2 py-0.5 rounded border border-white/10 text-gray-400">
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={cert.link}
                className="inline-flex items-center gap-2 text-xs font-bold text-primary group/link"
              >
                Verify Credential
                <ExternalLink className="w-3 h-3 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
