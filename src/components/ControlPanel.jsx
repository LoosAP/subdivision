const ControlPanel = ({ subdivisionLevel, setSubdivisionLevel, resetPoints }) => (
  <div style={{ padding: '20px', borderBottom: '1px solid #ddd' }}>
    <h3>Iteráció szintje: {subdivisionLevel} / 6</h3>
    <button 
      onClick={() => setSubdivisionLevel(prev => Math.min(6, prev + 1))} 
      disabled={subdivisionLevel >= 6}
      style={{ marginRight: '10px', padding: '10px' }}
    >
      Felosztás (Iteráció {subdivisionLevel + 1})
    </button>
    <button 
      onClick={() => setSubdivisionLevel(0)}
      disabled={subdivisionLevel === 0}
      style={{ marginRight: '10px', padding: '10px' }}
    >
      Visszaállítás (0. szint)
    </button>
    <button onClick={resetPoints} style={{ padding: '10px' }}>
      Pontok törlése
    </button>
    <p>Kattintson az ábrára pontok lerakásához. Záratlan alakzathoz legalább 3 pont szükséges.</p>
  </div>
);

export default ControlPanel;