export default function Home() {
  return (
    <section className="hero">
      <h1>Harsh Software Studio</h1>
      <p className="tagline">Crafting High-End, Accessible Digital Experiences</p>
      
      <div style={{ marginTop: '5rem', textAlign: 'left' }}>
        <h2 style={{ marginBottom: '2rem', fontSize: '1.8rem' }}>Excellence Standards</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          <div style={{ padding: '1.5rem', border: '1px solid rgba(128,128,128,0.2)' }}>
            <h3 style={{ color: 'var(--accent-color)', marginBottom: '0.5rem' }}>01 / Responsive Architecture</h3>
            <p style={{ fontSize: '0.9rem' }}>Flawless presentation tailored beautifully across all mobile, tablet, and desktop dimensions.</p>
          </div>
          <div style={{ padding: '1.5rem', border: '1px solid rgba(128,128,128,0.2)' }}>
            <h3 style={{ color: 'var(--accent-color)', marginBottom: '0.5rem' }}>02 / Intentional Accessibility</h3>
            <p style={{ fontSize: '0.9rem' }}>Completely keyboard navigable designs constructed with perfect WCAG semantic structures.</p>
          </div>
        </div>
      </div>
    </section>
  );
}