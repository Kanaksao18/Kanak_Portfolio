import React from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, ExternalLink } from 'lucide-react';

const Resume = () => {
  // Replace this with your actual Google Drive / OneDrive shareable link
  const resumeLink = 'https://drive.google.com/drive/folders/1ET5_apyfZ_AWhriCdSLGDeny7JiU9_8s?usp=sharing';
  const downloadLink = 'https://drive.google.com/uc?export=download&id=YOUR_FILE_ID';

  const highlights = [
    { label: 'CGPA', value: '8.18', sub: 'LPU — B.Tech CSE' },
    { label: 'Projects', value: '10+', sub: 'MERN, Android, Java' },
    { label: 'DSA', value: '300+', sub: 'Problems Solved' },
    { label: 'Certs', value: '5+', sub: 'Infosys, Google & more' },
  ];

  return (
    <section id="resume" className="py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            My <span className="text-primary italic">Resume</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            A snapshot of my education, skills, and achievements — ready to download.
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {highlights.map((item, i) => (
            <div
              key={i}
              className="glass p-6 text-center rounded-2xl hover:border-primary/30 transition-all duration-300"
            >
              <div className="text-3xl font-bold text-primary mb-1">{item.value}</div>
              <div className="text-sm font-semibold text-white mb-1">{item.label}</div>
              <div className="text-xs text-gray-500">{item.sub}</div>
            </div>
          ))}
        </motion.div>

        {/* Resume Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="glass p-10 md:p-14 border-primary/10 rounded-3xl flex flex-col md:flex-row items-center gap-10"
        >
          {/* Icon block */}
          <div className="shrink-0 p-6 bg-primary/10 rounded-2xl text-primary">
            <FileText className="w-16 h-16" />
          </div>

          {/* Text */}
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2">Kanak Sao — Full Stack Developer</h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              B.Tech CSE student at LPU with hands-on experience in MERN stack, Java full-stack &
              Android development. Passionate about building scalable, high-performance products.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <a
                href={resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-primary/10 border border-primary/30 rounded-xl text-primary font-semibold hover:bg-primary/20 transition-all duration-300"
              >
                <ExternalLink className="w-4 h-4" />
                View Resume
              </a>

              <a
                href={downloadLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 btn-primary rounded-xl font-semibold group"
              >
                <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                Download PDF
              </a>
            </div>
          </div>
        </motion.div>

        {/* Tech tag cloud */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {['React', 'Node.js', 'MongoDB', 'Express', 'Java', 'Spring Boot', 'Android', 'Kotlin', 'REST APIs', 'Tailwind CSS', 'Git', 'Docker'].map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-gray-300"
            >
              {tag}
            </span>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Resume;
