import { NavLink, Outlet, Link } from 'react-router-dom';
import { useLayoutEffect, useState } from 'react';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/nodejs', label: 'Node.js' },
  { to: '/contact', label: 'Contact' },
];

const themeStorageKey = 'aaditi-theme';

function getInitialTheme() {
  const savedTheme = window.localStorage.getItem(themeStorageKey);
  if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function Layout() {
  const [theme, setTheme] = useState(getInitialTheme);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    window.localStorage.setItem(themeStorageKey, nextTheme);
    setTheme(nextTheme);
  }

  return (
    <>
      <header className="nav">
        <Link to="/" className="brand"><span className="brand-mark" aria-hidden="true">A</span><span className="brand-name">Aaditi</span></Link>
        <nav aria-label="Main navigation">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}
              className={({ isActive }) => (isActive ? 'active' : '')}>
              {l.label}
            </NavLink>
          ))}
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'bright' : 'dark'} mode`}
            aria-pressed={theme === 'dark'}
            title={`${theme === 'dark' ? 'Dark' : 'Bright'} mode`}
          >
            <span aria-hidden="true">{theme === 'dark' ? '☾' : '☀'}</span>
          </button>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>Thanks for stopping by and exploring my little corner of the internet ♡</footer>
    </>
  );
}
