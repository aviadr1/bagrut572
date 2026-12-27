/** Path of a line with an open arrow head at its end. */
export const arrow = (x1: number, y1: number, x2: number, y2: number, h = 9): string => {
  const d = Math.atan2(y2 - y1, x2 - x1), p = (s: number) => `${(x2 + h * Math.cos(d + s)).toFixed(1)} ${(y2 + h * Math.sin(d + s)).toFixed(1)}`;
  return `M${x1} ${y1}L${x2} ${y2}M${p(2.6)}L${x2} ${y2}L${p(-2.6)}`;
};
