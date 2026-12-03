import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data.js';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const technologies = ['All', ...new Set(projects.flatMap((project) => project.tech))];
  const visibleProjects = filter === 'All'
    ? projects
    : projects.filter((project) => project.tech.includes(filter));

  return (
    <section className="projects-page">
      <span className="projects-kicker">✿ little projects, big learning ✿</span>
      <h1>Featured <em>projects</em></h1>
      <p className="projects-subtitle">A tiny collection of things I’ve been learning, trying, and making.</p>
      <div className="project-filters" aria-label="Filter projects by technology">
        {technologies.map((technology) => {
          const count = technology === 'All'
            ? projects.length
            : projects.filter((project) => project.tech.includes(technology)).length;

          return (
            <button
              key={technology}
              className="project-filter"
              type="button"
              onClick={() => setFilter(technology)}
              aria-pressed={filter === technology}
            >
              {technology} ({count})
              <span className="filter-sparkle filter-sparkle-left" aria-hidden="true">✦</span>
              <span className="filter-sparkle filter-sparkle-right" aria-hidden="true">✧</span>
            </button>
          );
        })}
      </div>
      <div className="featured-project-grid" aria-live="polite">
        {visibleProjects.map((project) => (
          <article className="featured-project-card" key={project.id}>
            <div className="featured-project-heading">
              <h2><Link to={`/projects/${project.id}`}>{project.title}</Link></h2>
              {project.newest && <span className="newest-badge">✦ NEWEST</span>}
            </div>
            <p>{project.description}</p>
            <div className="project-tags">
              {project.tech.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
            <div className="project-actions">
              <a href={project.demo} target="_blank" rel="noreferrer">Live site</a>
              <a href={project.github} target="_blank" rel="noreferrer">Repository</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
