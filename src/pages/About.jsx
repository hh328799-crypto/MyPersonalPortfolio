export default function About() {
  return (
    <section style={{ padding: '4rem 0', display: 'flex', gap: '4rem', flexWrap: 'wrap' }}>
      <div style={{ flex: '1 1 300px' }}>
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop" 
          alt="A modern glass architectural building reflecting a crisp clear sky" 
          style={{ width: '100%', height: '400px', objectFit: 'cover', filter: 'grayscale(100%)' }}
        />
      </div>
      <div style={{ flex: '2 1 400px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h2>The Philosophy</h2>
        <p style={{ marginTop: '1.5rem', fontSize: '1.05rem', opacity: 0.9 }}>
          As a front-end developer, I approach code the same way an architect approaches a physical structure—with an eye for minimalism, structural integrity, and exceptional aesthetics. 
        </p>
        <h3 style={{ marginTop: '2.5rem', marginBottom: '1rem', fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Technical Focus</h3>
        <ul style={{ listStyle: 'none', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          <li>✦ React Framework Ecosystem</li>
          <li>✦ Semantic HTML5 & Accessibility</li>
          <li>✦ Component-Driven Workflows</li>
          <li>✦ WCAG Contrast Engineering</li>
        </ul>
      </div>
    </section>
  );
}