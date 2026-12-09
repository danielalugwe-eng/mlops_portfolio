import { motion } from 'framer-motion';
import { GitBranch, Zap, BarChart2, Map, Database } from 'lucide-react';
import './Projects.css';

const PROJECTS = [
  {
    id: 'motor-pump-assistant',
    icon: <Zap size={22} />,
    color: '#ef4444',
    status: 'Independent project',
    title: 'Motor Pump Diagnostic Assistant',
    subtitle: 'Vibration classification and equipment-manual search',
    description: 'I built an independent diagnostic assistant with two paths: vibration-based fault classification and search across equipment-manual passages. A FastAPI service exposes the functions, and a Streamlit interface brings them together. Search results can include source references so a reader can check the manual text behind a response.',
    highlights: ['Includes stratified cross-validation and a random row holdout for classification', 'Code includes drift reports; independent recording-level and field validation are not established'],
    tags: ['Python', 'FastAPI', 'Streamlit', 'scikit-learn', 'Retrieval', 'Vibration analysis'],
    github: 'https://github.com/danielalugwe-eng/motor_pump_assistant',
  },
  {
    id: 'swiss-traffic',
    icon: <Map size={22} />,
    color: '#2dd4bf',
    status: 'Independent project',
    title: 'Swiss Traffic Analytics and ML Pipeline',
    subtitle: 'Traffic data processing and station-level forecast checks',
    description: 'I built a batch pipeline that prepares Swiss road-traffic files for analysis and modeling. DuckDB stores transformed data, and the project records model experiments and station/month quality checks. The committed evaluation report also makes a limitation visible: the November maximum station-error check failed its threshold.',
    highlights: ['The reviewed experiment covers one annual bulletin; multi-year generalization is not established', 'No report download is shown because the PDF contents have not been reconciled with the evaluation'],
    tags: ['Python', 'SQL', 'DuckDB', 'scikit-learn', 'Data quality'],
    github: 'https://github.com/danielalugwe-eng/swiss_traffic_pipeline',
  },
  {
    id: 'asia-livability-ai',
    icon: <BarChart2 size={22} />,
    color: '#0ea5e9',
    status: 'Independent project',
    title: 'Asia Livability AI',
    subtitle: 'Country indicators and configurable score exploration',
    description: 'I built a data pipeline and dashboard for exploring country indicators and a configurable weighted livability score. The dashboard lets people compare inputs and view projections. The score changes with the chosen weights and with the coverage and handling of the underlying indicators.',
    highlights: ['The repository includes time-based evaluation and data-quality test code', 'Runtime test outcomes and forecast results have not been independently verified; the score is exploratory, not an objective ranking'],
    tags: ['Python', 'Streamlit', 'Data pipelines', 'Machine learning', 'Evaluation'],
    github: 'https://github.com/danielalugwe-eng/asia_livability_ai',
  },
  {
    id: 'vancouver-traffic',
    icon: <Database size={22} />,
    color: '#8b5cf6',
    status: 'Independent project',
    title: 'Vancouver Traffic Analytics and Prediction',
    subtitle: 'Traffic data workflow with BigQuery model outputs',
    description: 'I built a traffic analytics and prediction workflow with code for layered data preparation and model training. The training asset reads BigQuery features and writes predictions and evaluation metrics back to BigQuery; it also includes code to upload versioned model artifacts to Cloud Storage.',
    highlights: ['Cloud execution, scheduled runs, dashboard availability, and CI outcomes have not been verified', 'Describes code and configuration capabilities, not a currently running service'],
    tags: ['Python', 'BigQuery', 'SQL', 'scikit-learn', 'Cloud Storage', 'Data pipelines'],
    github: 'https://github.com/danielalugwe-eng/vancouver_traffic_pipeline',
  },
];

const fade = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div variants={fade}>
            <span className="section-label">Featured Work</span>
            <h2 className="section-title">ML Projects</h2>
            <p className="section-sub">
              Independent projects across applied machine learning, data engineering,
              retrieval, and Python applications.
            </p>
          </motion.div>

          <div className="projects-grid">
            {PROJECTS.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      whileHover={{ y: -6 }}
    >
      <div className="project-card__top">
        <div className="project-icon" style={{ background: `${project.color}22`, color: project.color }}>
          {project.icon}
        </div>
        <span className="project-status" style={{ color: project.color, borderColor: `${project.color}44`, background: `${project.color}11` }}>
          {project.status}
        </span>
      </div>

      <h3 className="project-title">{project.title}</h3>
      <p className="project-subtitle">{project.subtitle}</p>
      <p className="project-desc">{project.description}</p>
      <ul className="project-highlights">
        {project.highlights.map((highlight) => (
          <li key={highlight}>
            <span className="highlight-dot" style={{ background: project.color }} />
            {highlight}
          </li>
        ))}
      </ul>
      <div className="project-tags">
        {project.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
      </div>
      <div className="project-actions">
        <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
          <GitBranch size={15} /> Code
        </a>
      </div>
      <div className="project-card__glow" style={{ background: `radial-gradient(circle at 50% 0%, ${project.color}22 0%, transparent 70%)` }} />
    </motion.article>
  );
}
