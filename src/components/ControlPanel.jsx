const ControlPanel = ({ subdivisionLevel, setSubdivisionLevel, resetPoints }) => (
  <div style={{ 
    padding: '1rem 1.5rem',
    backgroundColor: '#2d3748',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    color: '#e2e8f0',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem'
  }}>
    <h3 style={{ margin: 0, fontWeight: 500 }}>Iteráció szintje: {subdivisionLevel} / 6</h3>
    <div style={{ display: 'flex', gap: '1rem' }}>
      <button 
        onClick={() => setSubdivisionLevel(prev => Math.min(6, prev + 1))} 
        disabled={subdivisionLevel >= 6}
      >
        Felosztás (Iteráció {subdivisionLevel + 1})
      </button>
      <button 
        onClick={() => setSubdivisionLevel(0)}
        disabled={subdivisionLevel === 0}
      >
        Visszaállítás (0. szint)
      </button>
      <button onClick={resetPoints}>
        Pontok törlése
      </button>
    </div>
    <p style={{ margin: 0, color: '#a0aec0', fontSize: '0.9rem' }}>Kattintson az ábrára pontok lerakásához.</p>
  </div>
);

export default ControlPanel;