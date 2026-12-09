import { useEffect, useRef, useState } from "react";
import bg from "../assets/lobby-bg.png";
import cloudthatLogo from "../../../shared/assets/cloudthat-logo.png";
import "../styles/auth.css";

/* ── SVG icon paths ── */
const PATHS = {
  user: ["M12 12a4 4 0 100-8 4 4 0 000 8z", "M5 20a7 7 0 0114 0"],
  mail: ["M3.5 6h17v12h-17z", "M4 7l8 6 8-6"],
  lock: ["M6 11h12v9H6z", "M9 11V8a3 3 0 016 0v3"],
  shield: ["M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z", "M9 12l2 2 4-4"],
  brief: ["M4 8h16v11H4z", "M9 8V5h6v3", "M4 13h16"],
  bolt: ["M13 3L5 14h6l-1 7 8-11h-6z"],
  chart: ["M4 20v-4M9 20v-7M14 20v-5M19 20V10", "M4 11l5-4 4 3 6-6M15 4h4v4"],
  head: ["M5 14v-2a7 7 0 0114 0v2", "M5 14h3v5H5zM16 14h3v5h-3z"],
};

export const Icon = ({ name, size }) => (
  <svg
    className="ic-i"
    style={size ? { width: size, height: size } : null}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {PATHS[name].map((d) => (
      <path key={d} d={d} />
    ))}
  </svg>
);

/* ── Small inline SVGs ── */
const Eye = ({ off }) => (
  <svg
    className="ic-i"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
    {off && <path d="M4 4l16 16" />}
  </svg>
);

const Chevron = ({ open }) => (
  <svg
    className={"ic-i ic-chev" + (open ? " open" : "")}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const Check = () => (
  <svg
    viewBox="0 0 24 24"
    width="1.1em"
    height="1.1em"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12l5 5 9-10" />
  </svg>
);

/* ── Custom dropdown ── */
function Select({ id, options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const away = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", away);
    return () => document.removeEventListener("mousedown", away);
  }, [open]);

  const pick = (o) => {
    onChange({ target: { value: o, type: "select" } });
    setOpen(false);
  };

  const onKey = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setHi(options.indexOf(value));
        setOpen(true);
        return;
      }
      setHi(
        (h) =>
          (h + (e.key === "ArrowDown" ? 1 : -1) + options.length) %
          options.length
      );
    } else if (e.key === "Enter" && open) {
      e.preventDefault();
      pick(options[hi]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div className="ic-select" ref={ref}>
      <button
        type="button"
        id={id}
        className="ic-sel-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => {
          setHi(options.indexOf(value));
          setOpen(!open);
        }}
        onKeyDown={onKey}
      >
        {value}
      </button>
      <Chevron open={open} />
      {open && (
        <ul className="ic-menu" role="listbox" aria-labelledby={id}>
          {options.map((o, i) => (
            <li
              key={o}
              role="option"
              aria-selected={o === value}
              className={i === hi ? "hi" : ""}
              onMouseEnter={() => setHi(i)}
              onClick={() => pick(o)}
            >
              {o}
              <Check />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ── Reusable form field ── */
export function Field({ id, label, icon, toggle, error, select, ...rest }) {
  const [show, setShow] = useState(false);
  return (
    <div className="ic-field">
      <label htmlFor={id}>{label}</label>
      <div className={"ic-input" + (error ? " bad" : "")}>
        <Icon name={icon} />
        {select ? (
          <Select
            id={id}
            options={select}
            value={rest.value}
            onChange={rest.onChange}
          />
        ) : (
          <input
            id={id}
            name={id}
            {...rest}
            type={toggle ? (show ? "text" : "password") : rest.type || "text"}
          />
        )}
        {toggle && (
          <button
            type="button"
            className="ic-eye"
            aria-label={show ? "Hide password" : "Show password"}
            onClick={() => setShow(!show)}
          >
            <Eye off={show} />
          </button>
        )}
      </div>
      {error && <p className="ic-err">{error}</p>}
    </div>
  );
}

/* ── Card wrapper ── */
export function Card({ title, sub, children, className = "" }) {
  return (
    <div className={`ic-card ${className}`}>
      <h2>{title}</h2>
      {sub && <p className="ic-sub">{sub}</p>}
      {children}
    </div>
  );
}

/* ── Audio player demo ── */
const BARS = [
  7, 7, 9, 13, 22, 26, 36, 48, 44, 34, 28, 12, 18, 26, 34, 30, 42, 46, 36,
  24, 12, 10, 14, 18, 22, 26, 30, 20,
];
const TOTAL = 134; // 2:14
const fmt = (s) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

function Player() {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(
      () => setT((v) => (v + 0.1 >= TOTAL ? 0 : v + 0.1)),
      100
    );
    return () => clearInterval(id);
  }, [playing]);

  const seek = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setT(((e.clientX - r.left) / r.width) * TOTAL);
  };

  const done = Math.floor((t / TOTAL) * BARS.length);

  return (
    <div className="ic-player">
      <div className="ic-ph">
        <button
          type="button"
          className="ic-play"
          aria-label={playing ? "Pause" : "Play"}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? (
            <svg className="p" viewBox="0 0 24 24" fill="#fff">
              <rect x="6" y="4" width="4.5" height="16" rx="1" />
              <rect x="13.5" y="4" width="4.5" height="16" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="#fff">
              <path d="M6 3.5l14 8.5-14 8.5z" />
            </svg>
          )}
        </button>
        <div>
          <strong>Q4 Earnings Audio Brief</strong>
          <span>
            {playing ? "Playing" : "Paused"} &bull; Executive summary
          </span>
        </div>
      </div>

      <div className={"ic-wave" + (playing ? " playing" : "")}>
        {BARS.map((h, i) => (
          <i
            key={i}
            className={i < done ? "on" : ""}
            style={{ height: `${h / 10}em`, "--i": i }}
          />
        ))}
      </div>

      <div className="ic-prog" onClick={seek}>
        <span style={{ width: `${(t / TOTAL) * 100}%` }} />
      </div>

      <div className="ic-time">
        <span>{fmt(t)}</span>
        <span>{fmt(TOTAL)}</span>
      </div>
    </div>
  );
}

/* ── Main layout ── */
export default function AuthLayout({ children }) {
  return (
    <main className="ic-page" style={{ "--bg": `url(${bg})` }}>
      {/* Decorative SVG panel (curved separator between left & right) */}
      <svg
        className="ic-panel"
        viewBox="0 0 1678 937"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#DCE8F1" />
            <stop offset=".55" stopColor="#EAF3FA" />
            <stop offset="1" stopColor="#F5F7FA" />
          </linearGradient>
          <linearGradient id="sw" x1="0" x2="1">
            <stop offset="0" stopColor="#2B78C2" stopOpacity="0" />
            <stop offset="1" stopColor="#0F87D7" stopOpacity=".5" />
          </linearGradient>
        </defs>
        <path
          d="M1045 0C960 90 925 230 935 330 948 450 900 560 868 660 835 770 790 860 760 937H1678V0Z"
          fill="url(#pg)"
        />
        <path
          d="M1045 0C960 90 925 230 935 330 948 450 900 560 868 660 835 770 790 860 760 937"
          fill="none"
          stroke="#fff"
          strokeWidth="7"
          strokeOpacity=".75"
        />
        <path
          d="M1000 0C930 100 900 240 910 340 925 470 870 580 835 680"
          fill="none"
          stroke="#2B78C2"
          strokeWidth="2"
          strokeOpacity=".5"
        />
        <path
          d="M1130 150C1260 20 1520 0 1678 55"
          fill="none"
          stroke="url(#sw)"
          strokeWidth="3"
        />
        <path
          d="M1230 215C1350 100 1540 70 1678 120"
          fill="none"
          stroke="url(#sw)"
          strokeWidth="2"
        />
        <path
          d="M1678 380C1590 450 1560 640 1678 730V380Z"
          fill="#2B78C2"
          fillOpacity=".3"
        />
        <path
          d="M780 937C920 850 1100 880 1260 937Z"
          fill="#DCE8F1"
          fillOpacity=".35"
        />
      </svg>

      {/* Decorative dot grids */}
      <i className="ic-dots a" />
      <i className="ic-dots b" />

      {/* Left branding panel */}
      <section className="ic-left">
        <div className="ic-brand">
          <img src={cloudthatLogo} alt="CloudThat" style={{ height: "1.35em" }} />
          <span>
            <span style={{ color: "#FFFFFF" }}>InsightCast</span> <b>AI</b>
          </span>
        </div>

        <Player />
      </section>

      {/* Right form area */}
      <section className="ic-right">{children}</section>
    </main>
  );
}
