import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="about">
      <div className="hero-glow hero-glow--a" />
      <div className="hero-glow hero-glow--b" />
      <div className="hero-grid" />

      <div className="container hero-inner">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <motion.div
            className="hero-avatar-wrap"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <img src="/profile.jpg" alt="Daniel Alugwe" className="hero-avatar" />
          </motion.div>

          <div className="hero-label section-label">AI Engineer</div>
          <h1 className="hero-title">
            Applied AI and machine learning, built in Python.
          </h1>
          <p className="hero-sub">
            I build Python projects that connect data, machine-learning models, and
            useful applications. My work includes vibration-based diagnostics,
            equipment-manual search, model evaluation, and data pipelines. I am based
            in Nigeria and interested in AI engineering opportunities, including remote work.
          </p>

          <div className="hero-actions">
            <button
              className="btn btn-primary"
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Projects
            </button>
            <a className="btn btn-ghost" href="https://github.com/danielalugwe-eng" target="_blank" rel="noreferrer">
              GitHub Profile
            </a>
            <button
              className="btn btn-ghost"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contact
            </button>
          </div>
        </motion.div>

        <motion.div
          className="hero-terminal"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
        >
          <div className="terminal-header">
            <span className="dot dot--red" />
            <span className="dot dot--yellow" />
            <span className="dot dot--green" />
            <span className="terminal-title">project_notes.py</span>
          </div>
          <pre className="terminal-body"><code>{`# Independent project work\n\ninputs  ->  models  ->  useful applications`}</code></pre>
        </motion.div>
      </div>

      <motion.div className="hero-scroll" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
        <ArrowDown size={18} />
      </motion.div>
    </section>
  );
}
