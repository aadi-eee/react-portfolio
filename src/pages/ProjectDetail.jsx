import { useParams, Link } from 'react-router-dom';
import { projects } from '../data.js';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === Number(id));

  if (!project) {
    return (
      <section className="detail-card">
        <h1>Project not found</h1>
        <p><Link className="back-link" to="/projects">← Back to projects</Link></p>
      </section>
    );
  }

  return (
    <section className="detail-card">
      <span className="page-kicker">project no. {project.id}</span>
      <h1>{project.title}</h1>
      <p>{project.description}</p>
      <ul className="chips">
        {project.tech.map((t) => <li key={t}>{t}</li>)}
      </ul>
      <div className="project-actions detail-project-actions">
        <a href={project.demo} target="_blank" rel="noreferrer">Live site</a>
        <a href={project.github} target="_blank" rel="noreferrer">Repository</a>
      </div>
      <Link className="back-link" to="/projects">← Back to projects</Link>
    </section>
  );
}
