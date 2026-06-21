import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const skills = [
  { name: 'Web Dev', value: 82 },
  { name: 'IoT', value: 78 },
  { name: 'AI/CV', value: 72 },
  { name: 'Systems', value: 76 },
  { name: 'UI/UX', value: 68 },
  { name: 'DSA', value: 70 },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg - 90) * (Math.PI / 180);
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function getPolygonPoints(cx: number, cy: number, maxR: number, values: number[]) {
  return values
    .map((v, i) => {
      const angle = (360 / values.length) * i;
      const r = (v / 100) * maxR;
      const p = polarToCartesian(cx, cy, r, angle);
      return `${p.x},${p.y}`;
    })
    .join(' ');
}

export default function RadarChart() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  const cx = 150, cy = 150, maxR = 110;
  const levels = [25, 50, 75, 100];
  const values = skills.map((s) => s.value);
  const points = getPolygonPoints(cx, cy, maxR, values);

  return (
    <div className="flex flex-col items-center gap-6">
      <svg ref={ref} width="300" height="300" viewBox="0 0 300 300">
        {/* Background circles */}
        {levels.map((l) => {
          const r = (l / 100) * maxR;
          const pts = skills
            .map((_, i) => {
              const angle = (360 / skills.length) * i;
              const p = polarToCartesian(cx, cy, r, angle);
              return `${p.x},${p.y}`;
            })
            .join(' ');
          return (
            <polygon
              key={l}
              points={pts}
              fill="none"
              stroke="rgba(230,57,70,0.12)"
              strokeWidth="1"
            />
          );
        })}

        {/* Axis lines */}
        {skills.map((_, i) => {
          const angle = (360 / skills.length) * i;
          const end = polarToCartesian(cx, cy, maxR, angle);
          return (
            <line
              key={i}
              x1={cx} y1={cy}
              x2={end.x} y2={end.y}
              stroke="rgba(230,57,70,0.1)"
              strokeWidth="1"
            />
          );
        })}

        {/* Data polygon */}
        <motion.polygon
          points={inView ? points : getPolygonPoints(cx, cy, maxR, skills.map(() => 0))}
          fill="rgba(230,57,70,0.12)"
          stroke="#e63946"
          strokeWidth="1.5"
          style={{ filter: 'drop-shadow(0 0 6px rgba(230,57,70,0.5))' }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        />

        {/* Data dots */}
        {values.map((v, i) => {
          const angle = (360 / skills.length) * i;
          const r = (v / 100) * maxR;
          const p = polarToCartesian(cx, cy, r, angle);
          return (
            <motion.circle
              key={i}
              cx={p.x}
              cy={p.y}
              r="4"
              fill="#e63946"
              style={{ filter: 'drop-shadow(0 0 4px #e63946)' }}
              initial={{ r: 0 }}
              animate={inView ? { r: 4 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.08 }}
            />
          );
        })}

        {/* Labels */}
        {skills.map((s, i) => {
          const angle = (360 / skills.length) * i;
          const p = polarToCartesian(cx, cy, maxR + 20, angle);
          return (
            <text
              key={i}
              x={p.x}
              y={p.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="rgba(240,240,245,0.5)"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              {s.name}
            </text>
          );
        })}

        {/* Center dot */}
        <circle cx={cx} cy={cy} r="3" fill="rgba(230,57,70,0.4)" />
      </svg>

      {/* Legend */}
      <div className="grid grid-cols-3 gap-3 w-full">
        {skills.map((s) => (
          <div key={s.name} className="flex flex-col items-center gap-1">
            <span className="font-mono text-xs" style={{ color: 'var(--red)' }}>{s.value}%</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.65rem' }}>{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
