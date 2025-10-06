import React from 'react';

const DrawingArea = ({ controlPoints, curvePoints, handleCanvasClick }) => {
  const width = 800;
  const height = 600;

  // Az SVG 'd' attribútumának létrehozása
  const curvePathData = curvePoints.length > 0
    ? `M ${curvePoints[0].x} ${curvePoints[0].y} ` +
      curvePoints.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ') + 
      ' Z' // Z: Bezárja az alakzatot
    : '';

  // Az eredeti vezérlő poligon path (csak vonalak, szaggatott)
  const controlPathData = controlPoints.length > 0
    ? `M ${controlPoints[0].x} ${controlPoints[0].y} ` +
      controlPoints.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ') + 
      ' Z' // Z: Bezárja az alakzatot
    : '';


  return (
    <svg 
      width={width} 
      height={height} 
      style={{ border: '1px solid #333', cursor: 'crosshair' }} 
      onClick={handleCanvasClick}
    >
      {/* 1. Az eredeti kontroll poligon (piros szaggatott) */}
      <path 
        d={controlPathData} 
        stroke="red" 
        strokeWidth="1" 
        fill="none" 
        strokeDasharray="5,5"
      />

      {/* 2. A felosztott görbe (kék sima) */}
      {curvePoints.length >= 3 && (
        <path 
          d={curvePathData} 
          stroke="blue" 
          strokeWidth="2" 
          fill="none"
        />
      )}
      
      {/* 3. Vezérlőpontok (piros körök) */}
      {controlPoints.map((p, index) => (
        <circle 
          key={index} 
          cx={p.x} 
          cy={p.y} 
          r="5" 
          fill="red" 
          stroke="white"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
};
export default DrawingArea