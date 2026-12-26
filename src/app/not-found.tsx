import Link from 'next/link';

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: '72vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '120px',
        paddingBottom: '4rem',
      }}
    >
      <div className="container">
        <span className="section-index">404 / Page Not Found</span>
        <h1 className="section-title" style={{ marginBottom: '1.25rem' }}>
          The requested page could not be located.
        </h1>
        <p className="section-lead" style={{ marginBottom: '2rem' }}>
          Return to the PT Tradevance Global Resources homepage or submit a trade inquiry directly.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem' }}>
          <Link href="/" className="btn btn-primary">
            Back to Home
          </Link>
          <Link href="/contact/" className="btn btn-secondary">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
