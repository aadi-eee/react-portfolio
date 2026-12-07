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
              Hi, I’m Aaditi, a second-semester Computer Science student at
              Gachon University. I’m developing a foundation in web development
              and programming through coursework and hands-on projects. I’ve
              been working with HTML, CSS, JavaScript, React, Python, and Java,
              and I’m continuing to grow those skills by making things, testing
              ideas, and learning from each project.
            </p>
          </div>
          <div className="about-contactline">
            <span>✿ Computer Science at Gachon University</span>
            <span>✿ Second-semester student</span>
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
