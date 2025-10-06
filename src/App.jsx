import React, { useCallback, useEffect, useState } from 'react';

import ControlPanel from './components/ControlPanel';
import DrawingArea from './components/DrawingArea';
import { subdivide } from './utils/subdivisionLogic';

function App() {
  const [controlPoints, setControlPoints] = useState([]); // Eredeti pontok
  const [subdivisionLevel, setSubdivisionLevel] = useState(0); // 0-6 iteráció
  const [curvePoints, setCurvePoints] = useState([]); // Felosztott görbe pontjai

  // Kattintáskezelő a pontok lerakásához
  const handleCanvasClick = useCallback((event) => {
    const svg = event.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    setControlPoints(prev => [...prev, { x, y }]);
    setSubdivisionLevel(0); // Új pont lerakásakor a szint visszaáll 0-ra
  }, []);

  // Pontok törlése
  const resetPoints = useCallback(() => {
    setControlPoints([]);
    setSubdivisionLevel(0);
    setCurvePoints([]);
  }, []);

  // Görbe újraszámolása, ha a pontok vagy a szint változik
  useEffect(() => {
    if (controlPoints.length < 3) {
      setCurvePoints(controlPoints);
      return;
    }

    let currentPoints = controlPoints;
    for (let i = 0; i < subdivisionLevel; i++) {
      // Itt hívjuk a subdivide függvényt
      currentPoints = subdivide(currentPoints); 
    }
    setCurvePoints(currentPoints);
  }, [controlPoints, subdivisionLevel]);

  // A 0. szinten a felosztott pontok megegyeznek a kontroll pontokkal.
  const pointsToDisplay = subdivisionLevel === 0 ? controlPoints : curvePoints;

  return (
    <div className="app-container">
      <h1>2D Subdivision Curve (Chaikin's Algorithm)</h1>
      
      <div className="main-content">
        <ControlPanel 
          subdivisionLevel={subdivisionLevel}
          setSubdivisionLevel={setSubdivisionLevel}
          resetPoints={resetPoints}
        />
        
        <DrawingArea 
          className="drawing-area"
          controlPoints={controlPoints} 
          curvePoints={pointsToDisplay}
          handleCanvasClick={handleCanvasClick}
        />
      </div>
      
      <div className="stats">
        <p>Jelenlegi pontok száma: {pointsToDisplay.length} (Kezdőpontok: {controlPoints.length})</p>
      </div>
    </div>
  );
}

export default App;