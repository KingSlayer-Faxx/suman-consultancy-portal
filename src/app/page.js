import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'Suman Consultancy | Tailored Solutions for Growth',
  description: 'Exceptional consulting services delivering tailored solutions that drive growth and efficiency.',
};

export default function LandingPage() {
  return (
    <main className="container animate-fade-in" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ fontSize: '1.75rem', fontWeight: '700', letterSpacing: '-0.05em' }}>
          <span style={{ color: 'var(--primary)' }}>Suman</span>Consultancy
        </div>
        <nav style={{ display: 'flex', gap: '1.5rem' }}>
          <Link href="/login" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem' }}>Client Portal</Link>
        </nav>
      </header>

      <section className="text-center" style={{ maxWidth: '850px', margin: '0 auto', marginBottom: '6rem' }}>
        <h1 style={{ marginBottom: '1.5rem', fontSize: 'clamp(3rem, 8vw, 4.5rem)' }}>
          Driving <span style={{ color: 'var(--primary)' }}>Growth</span> and <span style={{ color: 'var(--secondary)' }}>Efficiency</span>
        </h1>
        <p style={{ fontSize: '1.25rem', marginBottom: '3rem', maxWidth: '700px', margin: '0 auto 3rem auto' }}>
          We provide exceptional, client-centric consulting services. Discover tailored solutions designed to elevate your business in a dynamic and innovative environment.
        </p>
        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="#services" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            Explore Our Services
          </Link>
          <Link href="/login" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            View Project Status
          </Link>
        </div>
      </section>

      <section id="services" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', marginBottom: '6rem' }}>
        <div className="glass-card" style={{ padding: '2.5rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🚀</div>
          <h3 style={{ color: 'var(--primary)', fontSize: '1.5rem' }}>Strategic Planning</h3>
          <p>Collaborative and supportive roadmaps tailored to your industry to foster long-term relationships and tangible growth.</p>
        </div>
        <div className="glass-card" style={{ padding: '2.5rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>⚙️</div>
          <h3 style={{ color: 'var(--secondary)', fontSize: '1.5rem' }}>Operational Efficiency</h3>
          <p>We streamline your processes with creative problem-solving and our deep foundational understanding of modern mechanics.</p>
        </div>
        <div className="glass-card" style={{ padding: '2.5rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>💻</div>
          <h3 style={{ color: 'var(--primary)', fontSize: '1.5rem' }}>Digital Transformation</h3>
          <p>Leveraging cutting-edge web applications and data services to secure and optimize your digital presence.</p>
        </div>
      </section>

      <footer className="glass-panel text-center" style={{ padding: '2rem', marginTop: '6rem' }}>
        <p style={{ margin: 0 }}>© 2026 Suman Consultancy. Empowering your journey with excellence.</p>
      </footer>
    </main>
  );
}
