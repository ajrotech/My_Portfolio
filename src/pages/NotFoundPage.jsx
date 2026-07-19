import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="page-shell">
      <section className="page-hero">
        <div className="container">
          <span className="section-label">404</span>
          <h1>This page could not be found.</h1>
          <p className="section-intro">Use the navigation to return to the portfolio or the projects page.</p>
          <Link className="btn btn-primary" to="/">
            Go home
          </Link>
        </div>
      </section>
    </main>
  );
}
