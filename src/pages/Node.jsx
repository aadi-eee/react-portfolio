import { Link } from 'react-router-dom';

const endpoints = [
  { path: '/', status: '200 OK', response: '"Welcome"' },
  { path: '/time', status: '200 OK', response: '{ "time": "current ISO timestamp" }' },
  { path: '/health', status: '200 OK', response: '{ "status": "ok", "uptimeSeconds": 1 }' },
  { path: '/other', status: '404 Not Found', response: '{ "error": "Not found", "path": "/other" }' },
  { path: '/data', status: '200 OK', response: 'JSON file contents (bonus)' },
];

const labTopics = [
  'Create a server with Node.js’s built-in http module',
  'Return a welcome message at GET /',
  'Return the current time as JSON at GET /time',
  'Expose a health check at GET /health',
  'Respond with 404 Not Found for unrecognized routes',
  'Start the server with an npm start script and read PORT from .env',
  'Bonus: read a JSON file with fs and return it at GET /data',
];

export default function Node() {
  return (
    <section className="node-page">
      <header className="page-heading">
        <span className="page-kicker">server-side learning</span>
        <h1>Node.js <em>lab</em></h1>
        <p>
          A small HTTP server exercise: routing requests, returning JSON, and
          configuring a server with environment variables.
        </p>
      </header>

      <div className="node-showcase">
        <section className="node-terminal" aria-labelledby="node-terminal-title">
          <div className="node-terminal-heading">
            <span className="node-terminal-dots" aria-hidden="true">● ● ●</span>
            <h2 id="node-terminal-title">Expected responses</h2>
          </div>
          <ul className="node-endpoints">
            {endpoints.map(({ path, status, response }) => (
              <li key={path} className="node-endpoint">
                <div className="node-endpoint-meta">
                  <code>GET {path}</code>
                  <span className={status.startsWith('404') ? 'node-status error' : 'node-status'}>
                    {status}
                  </span>
                </div>
                <code className="node-response">{response}</code>
              </li>
            ))}
          </ul>
          <p className="node-terminal-note">
            Target behavior from the lab brief; these examples are not live API calls.
          </p>
        </section>

        <section className="node-topics" aria-labelledby="node-topics-title">
          <span className="node-label">the assignment</span>
          <h2 id="node-topics-title">What the lab covers</h2>
          <ul>
            {labTopics.map((topic) => <li key={topic}>{topic}</li>)}
          </ul>
        </section>
      </div>

      <div className="node-footer">
        <p>
          This portfolio is hosted as a static React site, so the server routes
          above describe the Node.js lab rather than a backend running here.
        </p>
        <Link className="btn ghost" to="/projects">
          Explore my projects <span aria-hidden="true">✦</span>
        </Link>
      </div>
    </section>
  );
}
