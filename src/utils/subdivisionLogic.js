// utils/subdivisionLogic.js

/**
 * 2D Felosztási séma (Chaikin-algoritmus, zárt görbére).
 * Minden él két új pontot hoz létre a görbe simítására.
 * @param {Array<{x: number, y: number}>} points - A jelenlegi pontok tömbje.
 * @param {number} t - A súlyozási paraméter (Chaikin-nél 0.25).
 * @returns {Array<{x: number, y: number}>} Az új, felosztott pontok tömbje.
 */
export const subdivide = (points, t = 0.25) => {
  if (points.length < 3) return points; 

  let newPoints = [];
  const N = points.length;

  for (let i = 0; i < N; i++) {
    const P_i = points[i];
    const P_i_plus_1 = points[(i + 1) % N]; // Zárt alakzat

    // Q1: Első új pont: (1-t) * P_i + t * P_{i+1}
    const Q1 = {
      x: (1 - t) * P_i.x + t * P_i_plus_1.x,
      y: (1 - t) * P_i.y + t * P_i_plus_1.y,
    };

    // Q2: Második új pont: t * P_i + (1-t) * P_{i+1}
    const Q2 = {
      x: t * P_i.x + (1 - t) * P_i_plus_1.x,
      y: t * P_i.y + (1 - t) * P_i_plus_1.y,
    };

    newPoints.push(Q1);
    newPoints.push(Q2);
  }
  return newPoints;
};