import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Linkedin, Github } from 'lucide-react';

// Custom LeetCode brand icon (not available in lucide-react)
const LeetCodeIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
  </svg>
);
import axios from 'axios';
import { cn } from '../lib/utils';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/contact`, formData);
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Contact error:', error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8 italic">Let's <span className="text-primary italic">Connect.</span></h2>
            <p className="text-gray-400 text-lg mb-12">
              Interested in collaborating or have a project in mind? Feel free to reach out. I'm always open to discussing new opportunities and technical challenges.
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-6 group">
                <div className="p-4 bg-primary/10 rounded-2xl text-primary transition-all group-hover:bg-primary/20">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase text-gray-500 tracking-widest mb-1">Email</div>
                  <div className="text-lg font-medium">ksao180205@gmail.com</div>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="p-4 bg-purple-400/10 rounded-2xl text-purple-400 transition-all group-hover:bg-purple-400/20">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase text-gray-500 tracking-widest mb-1">Location</div>
                  <div className="text-lg font-medium">Jalandhar, Punjab</div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a href="https://www.linkedin.com/in/kanaksao18/" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-xl hover:text-primary hover:border-primary/40 transition-all"><Linkedin /></a>
              <a href="https://github.com/kanaksao18" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-xl hover:text-primary hover:border-primary/40 transition-all"><Github /></a>
              <a href="https://leetcode.com/u/ksao180205/" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-xl hover:text-primary hover:border-primary/40 transition-all"><LeetCodeIcon className="w-6 h-6" /></a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass p-10 border-primary/10 relative overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="grid gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-mono text-gray-500 uppercase tracking-widest ml-1">Your Name</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-dark border border-white/10 p-4 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="John Doe"
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-mono text-gray-500 uppercase tracking-widest ml-1">Email Address</label>
                  <input
                    type="email"
                    required
                    className="w-full bg-dark border border-white/10 p-4 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="john@example.com"
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-mono text-gray-500 uppercase tracking-widest ml-1">Message</label>
                  <textarea
                    rows={4}
                    required
                    className="w-full bg-dark border border-white/10 p-4 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="Tell me about your project..."
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full btn-primary flex items-center justify-center gap-3 py-4 text-lg group"
              >
                {status === 'sending' ? 'Sending...' : status === 'success' ? 'Sent!' : 'Work With Me'}
                <Send className={cn("w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform", status === 'success' && "hidden")} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
