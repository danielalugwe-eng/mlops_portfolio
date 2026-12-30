import { motion } from 'framer-motion';
import './Stack.css';

const CATEGORIES = [
  { label: 'Languages and data', color: '#6366f1', items: ['Python', 'SQL', 'DuckDB', 'PostgreSQL'] },
  { label: 'Machine learning', color: '#2dd4bf', items: ['scikit-learn', 'Model evaluation', 'Time-based validation'] },
  { label: 'Application development', color: '#f59e0b', items: ['FastAPI', 'React', 'TypeScript', 'Streamlit', 'Retrieval with source references'] },
  { label: 'Experimentation and operations', color: '#4ade80', items: ['Data-quality checks', 'Drift-report code'] },
];

export default function Stack() {
  return (
    <section id="stack" className="stack">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">Selected Toolkit</span>
          <h2 className="section-title">Tools used in selected projects</h2>
          <p className="section-sub">These tools appear in the projects above. The implementation and level of use vary by project.</p>
        </motion.div>

        <div className="stack-grid">
          {CATEGORIES.map((cat, ci) => (
            <motion.div
              key={cat.label}
              className="stack-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
            >
              <div className="stack-card__header" style={{ borderLeftColor: cat.color }}>
                <span style={{ color: cat.color }}>{cat.label}</span>
              </div>
              <div className="stack-items">
                {cat.items.map((item, ii) => (
                  <motion.span
                    key={item}
                    className="stack-item"
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: ci * 0.05 + ii * 0.04 }}
                    style={{ '--item-color': cat.color }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
