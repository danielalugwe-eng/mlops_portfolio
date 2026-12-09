import { motion } from 'framer-motion';
import { GitBranch, ExternalLink } from 'lucide-react';
import './Contact.css';

const LINKS = [
  {
    icon: <GitBranch size={20} />,
    label: 'GitHub',
    sub: 'Explore my code and project notes',
    href: 'https://github.com/danielalugwe-eng',
    color: '#6366f1',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <motion.div
          className="contact-inner"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="contact-glow" />
          <span className="section-label">Contact</span>
          <h2 className="section-title">Let’s talk about applied AI.</h2>
          <p className="contact-sub">
            I am interested in AI engineering opportunities and practical applications
            of machine learning. You can explore my code and project notes on GitHub.
          </p>
          <div className="contact-links">
            {LINKS.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="contact-link-card"
                whileHover={{ y: -4, borderColor: `${link.color}66` }}
                transition={{ type: 'spring', stiffness: 400 }}
                style={{ '--link-color': link.color }}
              >
                <span className="contact-link-icon" style={{ color: link.color, background: `${link.color}18` }}>
                  {link.icon}
                </span>
                <div>
                  <div className="contact-link-label">{link.label}</div>
                  <div className="contact-link-sub">{link.sub}</div>
                </div>
                <ExternalLink size={14} className="contact-link-arrow" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
      <footer className="footer">
        <div className="container">
          <span className="footer-mono">Daniel Alugwe</span>
          <span className="footer-mid">Built with React + Framer Motion</span>
          <span className="footer-year">2026</span>
        </div>
      </footer>
    </section>
  );
}
