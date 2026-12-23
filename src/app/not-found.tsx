import './site.css';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="hero lost"><div className="wrap">
      <h1>No train stops here</h1>
      <p className="hero-intro">This page does not exist, or it has moved.</p>
      <p className="actions"><Link className="btn btn-yellow" href="/">Go to the home page</Link></p>
    </div></main>
  );
}
