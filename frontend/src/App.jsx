import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Code, Briefcase, Mail, MessageSquare, Code2, 
  Terminal, Database, Layout, ExternalLink, 
  ChevronRight, Send
} from 'lucide-react';
import axios from 'axios';

function App() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await axios.post('/api/contact', formData);
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(null), 5000);
    } catch (error) {
      console.error('Error sending message:', error);
      setStatus('error');
      setTimeout(() => setStatus(null), 5000);
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="app-container">
      {/* Navigation */}
      <nav className="navbar glass">
        <div className="nav-brand">
          <Code2 size={28} color="var(--primary)" />
          <span>DevPortfolio</span>
        </div>
        <div className="nav-links">
          <a href="#about" className="nav-link">About</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#experience" className="nav-link">Experience</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>
      </nav>

      <main className="main-content">
        {/* Hero Section */}
        <section id="home" className="hero">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="hero-badge"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            Available for new opportunities
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-title"
          >
            Hi, I'm <span className="accent-text">Nitya Sai</span>.<br />
            I build <span className="gradient-text">digital experiences</span>.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hero-subtitle"
          >
            A passionate Full-Stack Developer specializing in creating modern, scalable, and user-centric web applications.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="hero-actions"
          >
            <a href="#projects" className="btn btn-primary">
              View My Work <ChevronRight size={18} />
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </motion.div>
        </section>

        {/* About & Skills */}
        <section id="about" className="section">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <h2 className="section-title">About & Skills</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>
              <div style={{ flex: '1 1 400px' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '1rem' }}>
                  I'm a software engineer with over 5 years of experience building applications from the ground up. I thrive in environments where I can tackle complex problems and deliver elegant solutions.
                </p>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                  My core focus is on JavaScript ecosystems, predominantly React and Node.js. I'm constantly learning new technologies to stay at the forefront of web development.
                </p>
              </div>
              
              <div style={{ flex: '1 1 400px' }}>
                <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="skills-grid">
                  <motion.div variants={fadeInUp} className="skill-card glass">
                    <Layout size={32} className="skill-icon" />
                    <h4>Frontend</h4>
                    <span className="project-tag">React, Vue, CSS</span>
                  </motion.div>
                  <motion.div variants={fadeInUp} className="skill-card glass">
                    <Terminal size={32} className="skill-icon" />
                    <h4>Backend</h4>
                    <span className="project-tag">Node, Express, Python</span>
                  </motion.div>
                  <motion.div variants={fadeInUp} className="skill-card glass">
                    <Database size={32} className="skill-icon" />
                    <h4>Database</h4>
                    <span className="project-tag">MongoDB, SQLite, SQL</span>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeInUp}
          >
            <h2 className="section-title">Featured Projects</h2>
            
            <div className="projects-grid">
              <motion.div variants={fadeInUp} className="project-card glass">
                <div className="project-image">
                  <h3 style={{ position: 'absolute', color: 'rgba(255,255,255,0.8)', fontSize: '2rem', fontFamily: 'var(--font-heading)' }}>Nexus CRM</h3>
                </div>
                <div className="project-content">
                  <h3 className="project-title">Nexus CRM Platform</h3>
                  <p className="project-desc">A full-stack customer relationship management tool built with React and Node.js. Features real-time pipeline tracking and analytics.</p>
                  <div className="project-tags">
                    <span className="project-tag">React</span>
                    <span className="project-tag">Node.js</span>
                    <span className="project-tag">SQLite</span>
                  </div>
                  <div className="project-links">
                    <a href="#" className="project-link"><Code size={16} /> Source</a>
                    <a href="#" className="project-link"><ExternalLink size={16} /> Live Demo</a>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={fadeInUp} className="project-card glass">
                <div className="project-image">
                  <h3 style={{ position: 'absolute', color: 'rgba(255,255,255,0.8)', fontSize: '2rem', fontFamily: 'var(--font-heading)' }}>Quantum Route</h3>
                </div>
                <div className="project-content">
                  <h3 className="project-title">Quantum Emergency Routing</h3>
                  <p className="project-desc">An advanced routing system for emergency vehicles featuring active signal pre-emption and real-time synchronization.</p>
                  <div className="project-tags">
                    <span className="project-tag">React</span>
                    <span className="project-tag">WebSockets</span>
                    <span className="project-tag">OSRM</span>
                  </div>
                  <div className="project-links">
                    <a href="#" className="project-link"><Code size={16} /> Source</a>
                    <a href="#" className="project-link"><ExternalLink size={16} /> Live Demo</a>
                  </div>
                </div>
              </motion.div>
              
              <motion.div variants={fadeInUp} className="project-card glass">
                <div className="project-image">
                  <h3 style={{ position: 'absolute', color: 'rgba(255,255,255,0.8)', fontSize: '2rem', fontFamily: 'var(--font-heading)' }}>Rockfall AI</h3>
                </div>
                <div className="project-content">
                  <h3 className="project-title">Mining AI Risk Assessment</h3>
                  <p className="project-desc">A dashboard for monitoring real-time sensor data with an AI model that predicts rockfall risks in mining zones.</p>
                  <div className="project-tags">
                    <span className="project-tag">Python</span>
                    <span className="project-tag">React</span>
                    <span className="project-tag">TensorFlow</span>
                  </div>
                  <div className="project-links">
                    <a href="#" className="project-link"><Code size={16} /> Source</a>
                    <a href="#" className="project-link"><ExternalLink size={16} /> Live Demo</a>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Experience Timeline */}
        <section id="experience" className="section">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <h2 className="section-title">Experience</h2>
            <div className="timeline">
              <motion.div variants={fadeInUp} className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content glass">
                  <div className="timeline-date">2024 - Present</div>
                  <h3 className="timeline-title">Senior Full-Stack Engineer</h3>
                  <div className="timeline-company">Tech Innovators Inc.</div>
                  <p style={{ color: 'var(--text-muted)' }}>Spearheaded the development of a microservices architecture handling millions of requests daily. Mentored junior developers and introduced modern CI/CD practices.</p>
                </div>
              </motion.div>
              
              <motion.div variants={fadeInUp} className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content glass">
                  <div className="timeline-date">2021 - 2024</div>
                  <h3 className="timeline-title">Frontend Developer</h3>
                  <div className="timeline-company">Creative Digital Solutions</div>
                  <p style={{ color: 'var(--text-muted)' }}>Built interactive user interfaces for various clients using React and Vue. Improved overall application performance by 40% through lazy loading and code splitting.</p>
                </div>
              </motion.div>
              
              <motion.div variants={fadeInUp} className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content glass">
                  <div className="timeline-date">2019 - 2021</div>
                  <h3 className="timeline-title">Software Developer Intern</h3>
                  <div className="timeline-company">Global Tech Agency</div>
                  <p style={{ color: 'var(--text-muted)' }}>Assisted in building RESTful APIs using Node.js and Express. Wrote unit tests and participated in daily stand-ups and sprint planning.</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Contact Form */}
        <section id="contact" className="section">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            className="contact-container"
          >
            <h2 className="section-title">Get In Touch</h2>
            <div className="glass" style={{ padding: '2rem' }}>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Your Name</label>
                  <input 
                    type="text" 
                    name="name" 
                    className="form-control" 
                    required 
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input 
                    type="email" 
                    name="email" 
                    className="form-control" 
                    required 
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea 
                    name="message" 
                    className="form-control" 
                    required 
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Hello! I'd like to talk about..."
                  ></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending...' : <><Send size={18} /> Send Message</>}
                </button>

                {status === 'success' && (
                  <div className="status-message status-success">
                    Thank you! Your message has been sent successfully.
                  </div>
                )}
                {status === 'error' && (
                  <div className="status-message status-error">
                    Oops! Something went wrong. Please try again.
                  </div>
                )}
              </form>
            </div>
          </motion.div>
        </section>

      </main>

      <footer className="footer glass" style={{ borderTop: 'none', borderRadius: '16px 16px 0 0' }}>
        <div className="social-links">
          <a href="#" className="social-link"><Code size={24} /></a>
          <a href="#" className="social-link"><Briefcase size={24} /></a>
          <a href="#" className="social-link"><MessageSquare size={24} /></a>
          <a href="#" className="social-link"><Mail size={24} /></a>
        </div>
        <p>&copy; {new Date().getFullYear()} Alex Developer. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
