import { DAYS_WEEK, MONTHS } from '../../data/dashboardCharts';

/* ---- Area Chart (gradient-filled line chart) ---- */
export const AreaChart = ({ values, labels, color = "#1F5F97", height = 180 }) => {
  const w = 440, h = height, pad = { t: 10, r: 10, b: 28, l: 44 };
  const cw = w - pad.l - pad.r, ch = h - pad.t - pad.b;
  const max = Math.max(...values) * 1.1;
  const min = Math.min(...values) * 0.9;
  const range = max - min || 1;
  const pts = values.map((v, i) => ({
    x: pad.l + (i / (values.length - 1)) * cw,
    y: pad.t + (1 - (v - min) / range) * ch,
  }));

  // Smooth bezier
  const bezier = pts.map((p, i) => {
    if (i === 0) return `M${p.x},${p.y}`;
    const prev = pts[i - 1];
    const cp = (p.x - prev.x) / 2.5;
    return `C${prev.x + cp},${prev.y} ${p.x - cp},${p.y} ${p.x},${p.y}`;
  }).join(" ");
  const areaPath = `${bezier} L${pts[pts.length - 1].x},${pad.t + ch} L${pts[0].x},${pad.t + ch} Z`;

  const gridLines = 4;
  const gridVals = Array.from({ length: gridLines + 1 }, (_, i) => min + (range / gridLines) * i);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="chart-svg" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={`ag-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {/* Grid lines */}
      {gridVals.map((gv, i) => {
        const y = pad.t + (1 - (gv - min) / range) * ch;
        return (
          <g key={i}>
            <line x1={pad.l} y1={y} x2={w - pad.r} y2={y} stroke="var(--line, #e5e7eb)" strokeWidth="0.8" />
            <text x={pad.l - 6} y={y + 3.5} textAnchor="end" fontSize="9" fill="var(--muted, #6b7280)" fontFamily="Inter, sans-serif">
              {gv >= 1000 ? `${(gv / 1000).toFixed(0)}k` : Number.isInteger(gv) ? gv : gv.toFixed(1)}
            </text>
          </g>
        );
      })}
      {/* X labels */}
      {(labels || MONTHS).slice(0, values.length).map((l, i) => {
        const x = pad.l + (i / (values.length - 1)) * cw;
        return <text key={l} x={x} y={h - 4} textAnchor="middle" fontSize="9" fill="var(--muted, #6b7280)" fontFamily="Inter, sans-serif">{l}</text>;
      })}
      {/* Area + line */}
      <path d={areaPath} fill={`url(#ag-${color.replace("#", "")})`} />
      <path d={bezier} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Dots */}
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#fff" stroke={color} strokeWidth="2" />
      ))}
    </svg>
  );
};

/* ---- Bar Chart ---- */
export const BarChart = ({ data, colorSet }) => {
  const w = 260, h = 170, pad = { t: 10, r: 10, b: 28, l: 38 };
  const cw = w - pad.l - pad.r, ch = h - pad.t - pad.b;
  const max = Math.max(...data.map((d) => d.v)) * 1.15;
  const barW = Math.min(36, cw / data.length * 0.6);
  const gap = cw / data.length;
  const colors = colorSet || ["#1F5F97", "#00A7A0", "#D8AE23", "#4457C8", "#ef4444"];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="chart-svg" preserveAspectRatio="xMidYMid meet">
      {/* Grid */}
      {[0, 1, 2, 3].map((i) => {
        const y = pad.t + (ch / 3) * i;
        return <line key={i} x1={pad.l} y1={y} x2={w - pad.r} y2={y} stroke="var(--line, #e5e7eb)" strokeWidth="0.6" />;
      })}
      {data.map((d, i) => {
        const bh = (d.v / max) * ch;
        const x = pad.l + gap * i + gap / 2 - barW / 2;
        const y = pad.t + ch - bh;
        return (
          <g key={d.l}>
            <rect x={x} y={y} width={barW} height={bh} rx={4} fill={colors[i % colors.length]} opacity="0.85" />
            <text x={x + barW / 2} y={y - 5} textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--ink, #111827)" fontFamily="Inter, sans-serif">
              {d.v}
            </text>
            <text x={x + barW / 2} y={h - 4} textAnchor="middle" fontSize="9" fill="var(--muted, #6b7280)" fontFamily="Inter, sans-serif">{d.l}</text>
          </g>
        );
      })}
    </svg>
  );
};

/* ---- Donut Chart ---- */
export const DonutChart = ({ data, size = 140 }) => {
  const r = 48, cx = size / 2, cy = size / 2, circumference = 2 * Math.PI * r;
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <div className="donut-wrap">
      <svg viewBox={`0 0 ${size} ${size}`} className="donut-svg">
        {data.map((d) => {
          const pct = d.value / total;
          const dash = circumference * pct;
          const gap = circumference - dash;
          const startOffset = circumference * data.slice(0, data.indexOf(d)).reduce((sum, item) => sum + item.value / total, 0);
          return (
            <circle key={d.label} cx={cx} cy={cy} r={r} fill="none" stroke={d.color} strokeWidth="18"
              strokeDasharray={`${dash} ${gap}`} strokeDashoffset={-startOffset}
              transform={`rotate(-90 ${cx} ${cy})`} strokeLinecap="butt" />
          );
        })}
        <circle cx={cx} cy={cy} r={r - 12} fill="var(--card, #fff)" />
        <text x={cx} y={cy - 4} textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--ink, #111827)" fontFamily="Inter, sans-serif">{total}%</text>
        <text x={cx} y={cy + 10} textAnchor="middle" fontSize="8" fill="var(--muted, #6b7280)" fontFamily="Inter, sans-serif">Total</text>
      </svg>
      <div className="donut-legend">
        {data.map((d) => (
          <div key={d.label} className="donut-item">
            <span className="donut-dot" style={{ background: d.color }} />
            <span className="donut-label">{d.label}</span>
            <span className="donut-val">{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---- Mini Weekly Bar Chart ---- */
export const WeeklyBars = ({ values, labels }) => {
  const max = Math.max(...values) * 1.15;
  const days = labels || DAYS_WEEK;
  return (
    <div className="weekly-bars">
      {values.map((v, i) => (
        <div key={days[i]} className="wb-col">
          <span className="wb-val">{v}</span>
          <div className="wb-track">
            <div className="wb-fill" style={{ height: `${(v / max) * 100}%` }} />
          </div>
          <span className="wb-day">{days[i]}</span>
        </div>
      ))}
    </div>
  );
};
