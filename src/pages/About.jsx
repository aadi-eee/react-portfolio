import { Link } from 'react-router-dom';
import { skills } from '../data.js';
import aboutPhoto from '../assets/about-photo.jpeg';

export default function About() {
  return (
    <section>
      <header className="page-heading">
        <span className="page-kicker">a little introduction</span>
        <h1>About <em>me</em></h1>
      </header>
      <div className="about-sheet">
        <aside className="about-profile">
          <img className="about-portrait" src={aboutPhoto} alt="Aaditi standing in front of a café in a white jacket" />
          <p className="about-caption">a little note about me</p>
          <span className="about-sticker">hello there ✿</span>
        </aside>
        <div className="about-main">
          <div className="about-bio">
            <p>
              Hi, I’m Aaditi, a computer science student who started college in
              2025. I’m building my skills one project at a time, exploring how
              HTML, CSS, and JavaScript come together to make interactive
              websites, while learning React, Python, and Java along the way.
              This portfolio is a little snapshot of what I’ve made so far and
              what I’m excited to keep learning.
            </p>
          </div>
          <div className="about-contactline">
            <span>✿ Computer science student</span>
            <span>✿ Learning one step at a time</span>
          </div>
          <hr className="about-rule" />
          <h2>My skills, so far</h2>
          <ul className="chips">
            {skills.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <Link className="btn ghost skills-project-link" to="/projects">
            Peek at my little projects <span aria-hidden="true">✦</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
