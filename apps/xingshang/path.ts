/** Point at fraction t of a polyline, and which way it heads there. */
export function along(line: [number, number][], t: number): { at: [number, number]; dx: number } {
  const seg: number[] = [];
  let total = 0;
  for (let i = 1; i < line.length; i++) {
    const d = Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]);
    seg.push(d);
    total += d;
  }
  let r = Math.max(0, Math.min(1, t)) * total;
  for (let i = 0; i < seg.length; i++) {
    if (r <= seg[i] || i === seg.length - 1) {
      const f = seg[i] ? Math.min(1, r / seg[i]) : 0;
      const [x0, y0] = line[i];
      const [x1, y1] = line[i + 1];
      return { at: [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f], dx: x1 - x0 };
    }
    r -= seg[i];
  }
  return { at: line[line.length - 1], dx: 1 };
}
