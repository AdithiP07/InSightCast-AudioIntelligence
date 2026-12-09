import { useState, useEffect, useRef, useCallback } from "react";
import "../styles/Dashboard.css";
import "../styles/Dashboard.features.css";
import "../styles/Dashboard.animations.css";
import robotImg from "../assets/chatbot-robot.png";
import cloudthatLogo from "../../../shared/assets/cloudthat-logo.png";

import {
  ROLES, NAV_CONFIG, REPORTS, LANGS, EQ_COUNT, EQ_BARS,
  fmtTime, todayLabel, SPARK_PTS,
} from "../data/dashboardData";
import { AvatarCropper } from './AvatarCropper';
import DashboardHomePage from "../pages/DashboardHomePage";
import UploadPage from "../pages/UploadPage";
import ReportsPage from "../pages/ReportsPage";
import ReportComparisonPage from "../pages/ReportComparisonPage";
import AudioSummariesPage from "../pages/AudioSummariesPage";
import ChatPage from "../pages/ChatPage";
import OrganizationInsightsPage from "../pages/OrganizationInsightsPage";
import ProfilePage from "../pages/ProfilePage";
import AdminUsersPage from "../pages/admin/AdminUsersPage";
import AdminRolesPage from "../pages/admin/AdminRolesPage";
import AdminAgentMonitoringPage from "../pages/admin/AdminAgentMonitoringPage";
import AdminSystemLogsPage from "../pages/admin/AdminSystemLogsPage";
import AdminAnalyticsPage from "../pages/admin/AdminAnalyticsPage";
const Icon = () => null;
const NavIcon = ({ name, size = 19 }) => {
  const icons = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    upload: <><path d="M12 16V4m-5 5 5-5 5 5" /><path d="M4 16v4h16v-4" /></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8M8 17h8" /></>,
    columns: <path d="M12 3v18M5 6h14M5 6l-3 8h6L5 6Zm14 0-3 8h6l-3-8ZM8 21h8" />,
    headphones: <><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><path d="M4 14h3v5H5a1 1 0 0 1-1-1v-4Zm16 0h-3v5h2a1 1 0 0 0 1-1v-4Z" /></>,
    chat: <><path d="M12 8V4m-2 0h4" /><rect x="4" y="8" width="16" height="12" rx="3" /><path d="M8.5 13h.01M15.5 13h.01M9 17h6" /></>,
    dollar: <><circle cx="12" cy="12" r="9" /><path d="M15 8.5c-.7-.7-1.6-1-3-1-1.7 0-2.8.8-2.8 2s1 1.8 2.8 2.2 2.8 1 2.8 2.2-1.1 2-2.8 2c-1.4 0-2.5-.4-3.2-1.2M12 5.5v13" /></>,
    trendUp: <><path d="m3 17 6-6 4 4 8-9" /><path d="M15 6h6v6" /></>,
    megaphone: <><path d="m3 11 18-5v12L3 13v-2Z" /><path d="M11 15v4a2 2 0 0 1-4 0v-5M21 10v4" /></>,
    processor: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4M10 10h4v4h-4z" /></>,
    building: <><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M8 7h2m4 0h2M8 11h2m4 0h2M8 15h2m4 0h2M10 21v-3h4v3" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    activity: <><path d="M22 12h-4l-3 9-6-18-3 9H2" /></>,
    terminal: <><path d="m4 17 6-6-6-6m8 14h8" /></>,
    barChart: <><path d="M4 20V10m5 10V4m5 16v-7m5 7V7" /></>,
    logout: <><path d="M10 17l5-5-5-5m5 5H3" /><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" /></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name] || <circle cx="12" cy="12" r="8" />}
    </svg>
  );
};

const Sparkline = ({ tone }) => {
  const pts = SPARK_PTS[tone] || SPARK_PTS.blue;
  const w = 100, h = 34;
  const step = w / (pts.length - 1);
  const coords = pts.map((y, i) => `${(i * step).toFixed(1)},${y}`);
  const line = "M" + coords.join(" L");
  const area = `${line} L${w},${h} L0,${h} Z`;
  const id = `grad-${tone}`;
  return (
    <svg className={`spark spark-${tone}`} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.25" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className="spark-area" d={area} fill={`url(#${id})`} />
      <path className="spark-line" pathLength="1" d={line} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
};

/* ================================================================
   DROPDOWN COMPONENT
   ================================================================ */
const Dropdown = ({ value, options, onChange, label, align = "right", variant = "box" }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", away); document.removeEventListener("keydown", esc); };
  }, [open]);
  return (
    <div className={`dd ${variant} ${open ? "open" : ""}`} ref={ref} onClick={(e) => e.stopPropagation()}>
      <button type="button" className="dd-btn" aria-haspopup="listbox" aria-expanded={open} aria-label={label} onClick={() => setOpen((o) => !o)}>
        <span>{value}</span>
        <Icon name="chevronDown" size={14} className="dd-caret" />
      </button>
      {open && (
        <ul className={`dd-menu ${align}`} role="listbox">
          {options.map((o) => (
            <li key={o}>
              <button type="button" role="option" aria-selected={o === value} className={o === value ? "sel" : ""} onClick={() => { onChange(o); setOpen(false); }}>
                <span>{o}</span>
                {o === value && <Icon name="check" size={14} stroke={3} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

/* ================================================================
   STAT CARD
   ================================================================ */
const StatCard = ({ label, value, delta, positive, icon, tone }) => (
  <div className="card stat">
    <div className="stat-head">
      <span className={`chip chip-${tone}`}>
        <Icon name={icon} size={17} />
      </span>
      <span className="stat-label">{label}</span>
    </div>
    <div className="stat-value">{value}</div>
    {delta && (
      <div className={`stat-delta ${positive ? "" : "neg"}`}>
        <Icon name={positive ? "up" : "arrowDown"} size={11} stroke={2.6} /> {delta} <span>vs last month</span>
      </div>
    )}
    <Sparkline tone={tone} />
  </div>
);

/* ================================================================
   CHART DATA & VISUALIZATION COMPONENTS
   ================================================================ */
/* ================================================================
   PROCESSING TRACKER (Upload page)
   ================================================================ */
const PROCESS_STEPS = [
  { label: "Uploaded", icon: "cloud" },
  { label: "Analyzing Document", icon: "search" },
  { label: "Generating Insights", icon: "bulb" },
  { label: "Building Knowledge Base", icon: "processor" },
  { label: "Generating Audio", icon: "headphones" },
  { label: "Completed", icon: "check" },
];

const ProcessingTracker = ({ step, progress }) => (
  <div className="processing-tracker">
    <div className="process-steps">
      {PROCESS_STEPS.map((s, i) => (
        <div key={s.label} className={`process-step ${i < step ? "done" : i === step ? "active" : "pending"}`}>
          <div className="process-icon">
            {i < step ? <Icon name="check" size={16} stroke={3} /> : <Icon name={s.icon} size={16} />}
          </div>
          <span className="process-label">{s.label}</span>
          {i < PROCESS_STEPS.length - 1 && <div className={`process-line ${i < step ? "done" : ""}`} />}
        </div>
      ))}
    </div>
    <div className="np-prog" style={{ marginTop: 16, height: 8, borderRadius: 8 }}>
      <span style={{ width: `${progress}%`, transition: "width 0.3s linear" }} />
    </div>
    <div style={{ textAlign: "center", marginTop: 8, fontSize: 13, fontWeight: 600, color: "var(--muted)" }}>
      {progress}% complete
    </div>
  </div>
);

/* ================================================================
   AUDIO PLAYER
   ================================================================ */
const AudioPlayer = ({ report, lang, speed, onClose, onLangChange }) => {
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [busy, setBusy] = useState(false);
  const [currentLang, setCurrentLang] = useState(lang);
  const duration = Math.round(report.dur * (currentLang === "English" ? 1 : 1.1));

  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => {
      setTime((t) => {
        const next = t + 0.2 * speed;
        if (next >= duration) { setPlaying(false); return 0; }
        return next;
      });
    }, 200);
    return () => clearInterval(id);
  }, [playing, duration, speed]);

  const handleLangSwitch = (l) => {
    setCurrentLang(l);
    if (onLangChange) onLangChange(l);
    if (l !== "English") {
      setBusy(true);
      setPlaying(false);
      setTimeout(() => { setBusy(false); setPlaying(true); }, 1500);
    }
  };

  const seek = (e) => {
    if (busy) return;
    const b = e.currentTarget.getBoundingClientRect();
    const p = Math.max(0, Math.min(0.98, (e.clientX - b.left) / b.width));
    setTime(p * duration);
  };

  const pct = duration ? Math.min(100, (time / duration) * 100) : 0;

  return (
    <div className={`card panel np-card ${playing ? "playing" : ""}`}>
      <div className="panel-head">
        <h2>
          <span className="chip chip-green sm"><Icon name="headphones" size={16} /></span>
          Audio Player
        </h2>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Dropdown variant="box" label="Language" value={currentLang} options={LANGS} onChange={handleLangSwitch} />
          {onClose && (
            <button className="round-btn" aria-label="Close player" onClick={onClose}>
              Close
            </button>
          )}
        </div>
      </div>
      <div className="np-row">
        <button className="np-btn" disabled={busy} aria-label={playing ? "Pause" : "Play"} onClick={() => { if (!busy) setPlaying((p) => !p); }}>
          {playing ? "Pause" : "Play"}
        </button>
        <div className="np-meta">
          <div className="np-top">
            <b>{report.name}</b>
            <span className="lang-tag">{currentLang}</span>
          </div>
          {busy ? (
            <div className="np-gen">
              <span>Generating {currentLang} audio...</span>
              <i />
            </div>
          ) : (
            <div className="np-eq">
              {[false, true].map((lit) => (
                <svg
                  key={lit ? "on" : "off"}
                  className={lit ? "eq eq-on" : "eq"}
                  viewBox={`0 0 ${EQ_COUNT * 4} 36`}
                  preserveAspectRatio="none"
                  style={lit ? { clipPath: `inset(0 ${100 - pct}% 0 0)` } : undefined}
                  aria-hidden="true"
                >
                  {EQ_BARS.map((h, j) => (
                    <rect key={j} style={{ "--i": j % 17 }} x={j * 4 + 0.6} y={18 - h / 2} width="2.8" height={h} rx="1.4" />
                  ))}
                </svg>
              ))}
            </div>
          )}
          <div className="np-prog" onClick={seek}>
            <span style={{ width: `${pct}%` }} />
          </div>
          <div className="np-time">
            <span>{fmtTime(time)}</span>
            <span>{fmtTime(duration)}</span>
          </div>
        </div>
        <button className="round-btn" aria-label="Download audio" title="Download audio">
          Download
        </button>
      </div>
    </div>
  );
};

/* ================================================================
   CHAT PANEL (Copilot-style, full page or sidebar)
   ================================================================ */
const CHAT_AI_RESPONSES = {
  finance: [
    "Based on the Financial Q1 Report, revenue increased by 12% compared to last quarter. The top performing region was South India, contributing 34% of total revenue. However, operating expenses increased by 8%, which impacted the net margin.",
    "The budget variance of 3.2% is within acceptable limits. Key areas of overspend include IT infrastructure (+12%) and contractor costs (+8%). I recommend reviewing vendor contracts for Q2.",
    "Cash flow analysis shows a positive trend with operating cash flow improving by 8.6%. The working capital cycle has been reduced by 3 days, indicating better inventory and receivables management.",
  ],
  sales: [
    "South India drove most of the July sales growth, led by enterprise deals which were up 21% month on month. The SMB pipeline in the North has softened by approximately 15% and needs attention.",
    "Your conversion rate of 24.8% is above the industry benchmark of 20%. The top 5 accounts contributed 42% of total deal value. I suggest focusing on cross-selling opportunities within these accounts.",
    "Pipeline coverage is at 3.2x, which is healthy. However, I notice the average deal cycle has increased by 2 days. Consider streamlining the approval process to maintain momentum.",
  ],
  marketing: [
    "Digital campaigns showed an impressive 340% ROI this quarter. Social media engagement is up 45%, with LinkedIn being the top-performing platform for B2B leads. Email campaigns maintained a 4.8% conversion rate.",
    "Customer acquisition cost has decreased by 12.3% to Rs 1,240. This improvement is primarily driven by organic search traffic growth (+28%) and improved landing page optimization.",
    "I recommend shifting 20% of the print advertising budget to digital channels. Based on current performance data, this could yield an estimated 85% improvement in overall marketing ROI.",
  ],
  operations: [
    "The operations review highlights cost overrun risk in 2 departments. Vendor concentration has been flagged - currently 68% of procurement is with 3 vendors. I recommend diversifying the vendor base to mitigate supply chain risk.",
    "On-time delivery performance is at 94%, up 3 percentage points from last quarter. Warehouse utilization has reached 87%, approaching the optimal threshold of 90%.",
    "Quality metrics show improvement with defect rate down to 0.8%. Customer satisfaction score is at 4.6/5. I suggest focusing on the remaining quality gaps in the assembly line to push defect rate below 0.5%.",
  ],
  ceo: [
    "Company-wide revenue stands at Rs 52.4 Cr with a growth rate of 12.8%. All departments are performing above targets except Marketing which has a slight budget overrun. The overall risk score remains Low at 2.4/10.",
    "Departmental analysis shows Sales leading growth at 12.6%, followed by Operations at 9.8%. I recommend the strategic initiatives: expanding South India operations, optimizing marketing channels, and diversifying the vendor base.",
    "The profit of Rs 9.6 Cr represents a 6.4% increase. Key drivers include improved sales efficiency and cost optimization in operations. I recommend reviewing the Q4 budget allocation to align spending with high-growth areas.",
  ],
  admin: [
    "System health is optimal. All 5 agents are operational with average uptime of 99.4%. Storage usage is at 42.8 GB with 15.6% month-over-month growth. At current rates, storage capacity planning should be reviewed next quarter.",
    "AI query volume has increased by 34.2% to 2,841 queries this month. Peak usage occurs between 10 AM and 2 PM IST. The Q&A agent handles 48% of all queries, followed by the KPI agent at 22%.",
    "142 total users with 98 active in the last 30 days. User adoption is up 18.2%. Finance and Sales departments show the highest engagement rates at 92% and 88% respectively.",
  ],
};

const CHAT_SUGGESTIONS = {
  finance: ["What are the key KPIs from Q1?", "Compare revenue vs last quarter", "Show profit margin trends", "Any budget overrun risks?"],
  sales: ["Which region drove most growth?", "Compare pipeline vs last month", "Top performing deals this quarter", "What's the conversion rate trend?"],
  marketing: ["What's our campaign ROI?", "Best performing channels", "Lead conversion analysis", "Compare spend vs acquisition cost"],
  operations: ["Show efficiency score breakdown", "Any vendor risk flagged?", "Team productivity comparison", "Resource utilization summary"],
  ceo: ["Overall business health summary", "Compare department performance", "What are the top risks?", "Strategic recommendations"],
  admin: ["System health overview", "User adoption statistics", "Agent performance report", "Storage usage trends"],
};

const ChatPanel = ({ role, roleKey, fullPage = false }) => {
  const [msgs, setMsgs] = useState([]);
  const [draft, setDraft] = useState("");
  const [listening, setListening] = useState(false);
  const [chatHistory] = useState([
    { q: "What are the key insights from the latest report?", when: "Today" },
    { q: "Compare Q2 and Q3 performance", when: "Yesterday" },
    { q: "Summarize risk factors", when: "2 days ago" },
  ]);
  const [chatSidebarOpen, setChatSidebarOpen] = useState(true);
  const [chatSidebarWidth, setChatSidebarWidth] = useState(() => (
    typeof window !== "undefined" && window.innerWidth <= 768 ? 220 : 280
  ));
  const msgsRef = useRef(null);
  const chatSidebarResizeStart = useRef({ x: 0, width: 280 });
  const idRef = useRef(0);
  const responseIdx = useRef(0);
  const chatFileRef = useRef(null);
  const recognitionRef = useRef(null);

  const startChatSidebarResize = (event) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    chatSidebarResizeStart.current = { x: event.clientX, width: chatSidebarWidth };
  };

  const resizeChatSidebar = (event) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const { x, width } = chatSidebarResizeStart.current;
    setChatSidebarWidth(Math.max(220, Math.min(480, width + x - event.clientX)));
  };

  const resizeChatSidebarWithKeyboard = (event) => {
    const step = event.shiftKey ? 40 : 20;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setChatSidebarWidth((width) => Math.min(480, width + step));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setChatSidebarWidth((width) => Math.max(220, width - step));
    } else if (event.key === "Home") {
      event.preventDefault();
      setChatSidebarWidth(220);
    } else if (event.key === "End") {
      event.preventDefault();
      setChatSidebarWidth(480);
    }
  };

  useEffect(() => {
    if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight;
  }, [msgs]);

  const getResponse = () => {
    const rk = roleKey || "finance";
    const pool = CHAT_AI_RESPONSES[rk] || CHAT_AI_RESPONSES.finance;
    const resp = pool[responseIdx.current % pool.length];
    responseIdx.current++;
    return resp;
  };

  const say = (text, isFile) => {
    const id = ++idRef.current;
    setMsgs((m) => [...m, { id: `${id}u`, who: "u", text, file: isFile || false }, { id: `${id}a`, who: "a", pending: true }]);
    setTimeout(() => {
      const aiText = isFile
        ? `I've received "${text}". I'm analyzing this document now. You can ask me any questions about its contents — KPIs, trends, risks, or specific data points.`
        : getResponse();
      setMsgs((m) =>
        m.map((x) =>
          x.id === `${id}a`
            ? { ...x, pending: false, text: aiText, src: `${role.dept === "All" ? "All departments" : role.dept} reports` }
            : x
        )
      );
    }, 1200);
  };

  /* ---- Attach document ---- */
  const onChatFile = (e) => {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    say(f.name, true);
  };

  /* ---- Voice input (Speech Recognition API) ---- */
  const toggleMic = () => {
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      setDraft("");
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      say("Voice input is not supported in this browser. Please use Chrome or Edge.");
      return;
    }
    const recognition = new SR();
    recognitionRef.current = recognition;
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = true;

    recognition.onstart = () => {
      setListening(true);
      setDraft("");
    };

    recognition.onresult = (event) => {
      let final = "";
      let interim = "";
      for (let i = 0; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript;
        } else {
          interim += event.results[i][0].transcript;
        }
      }
      setDraft(final + interim);
    };

    recognition.onerror = () => {
      setListening(false);
      setDraft("");
    };
    recognition.onend = () => setListening(false);

    recognition.start();
  };

  /* Send voice transcript on mic stop */
  const sendVoice = () => {
    if (recognitionRef.current) recognitionRef.current.stop();
    setListening(false);
    const v = draft.trim();
    if (v) {
      setDraft("");
      say(v);
    }
  };

  if (fullPage) {
    return (
      <div className={`chat-page${chatSidebarOpen ? "" : " sidebar-collapsed"}`} style={{ "--chat-sidebar-width": `${chatSidebarWidth}px` }}>
        {chatSidebarOpen && <div className="chat-sidebar">
          <div
            className="chat-sidebar-resize-handle"
            role="separator"
            aria-label="Resize chat sidebar"
            aria-orientation="vertical"
            aria-valuemin={220}
            aria-valuemax={480}
            aria-valuenow={chatSidebarWidth}
            aria-valuetext={`${chatSidebarWidth} pixels`}
            tabIndex={0}
            onPointerDown={startChatSidebarResize}
            onPointerMove={resizeChatSidebar}
            onKeyDown={resizeChatSidebarWithKeyboard}
          />
          <div className="chat-sidebar-head">
            <div className="chat-sidebar-brand-row">
              <div className="chat-sidebar-brand">
                <span className="chat-sidebar-mark" aria-hidden="true">
                  <NavIcon name="chat" size={18} />
                </span>
                <span className="chat-sidebar-brand-copy">
                  <strong>AI Assistant</strong>
                  <small>Report intelligence</small>
                </span>
              </div>
              <button className="chat-sidebar-toggle chat-sidebar-close-toggle" aria-label="Close chat sidebar" title="Close sidebar" onClick={() => setChatSidebarOpen(false)}>
                <svg className="sidebar-toggle-x" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                  <path d="m18 6-12 12M6 6l12 12" />
                </svg>
              </button>
            </div>
            <button className="chat-new-btn" onClick={() => { setMsgs([]); }}>
              New chat
            </button>
          </div>
          <div className="chat-history">
            <h4>Recent conversations</h4>
            {chatHistory.map((h, i) => (
              <button key={i} className="chat-history-item" onClick={() => say(h.q)}>
                <span className="chat-history-copy">
                  <b>{h.q}</b>
                  <small>{h.when}</small>
                </span>
              </button>
            ))}
          </div>
        </div>}

        <div className="chat-main">
          {!chatSidebarOpen && (
            <button className="chat-sidebar-toggle chat-sidebar-open" aria-label="Open chat sidebar" title="Open sidebar" onClick={() => setChatSidebarOpen(true)}>
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          )}
          <div className="msgs" ref={msgsRef} style={{ flex: 1 }}>
            {msgs.length === 0 && (
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: 40 }}>
                <img src={robotImg} alt="Audio Intelligence" style={{ width: 96, filter: "drop-shadow(0 14px 18px rgba(30,79,158,0.22))" }} draggable="false" />
                <h2 style={{ margin: 0, fontSize: 22 }}>What's on Agenda today?</h2>
                <p style={{ margin: 0, color: "var(--muted)", fontSize: 14 }}>Ask anything about your reports.</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginTop: 8, maxWidth: 520 }}>
                  {(CHAT_SUGGESTIONS[roleKey] || CHAT_SUGGESTIONS.finance).map((q) => (
                    <button key={q} className="chat-suggest" onClick={() => say(q)}>
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {msgs.map((m) =>
              m.who === "u" ? (
                <div className="msg u" key={m.id}>{m.file && <><Icon name="file" size={13} style={{ verticalAlign: -2, marginRight: 6 }} /></>}{m.text}</div>
              ) : (
                <div className="msg a" key={m.id}>
                  {m.pending ? (
                    <div className="typing"><i /><i /><i /></div>
                  ) : (
                    <>
                      {m.text}
                      {m.src && (
                        <small>
                          <Icon name="file" size={13} />
                          Source: {m.src}
                        </small>
                      )}
                    </>
                  )}
                </div>
              )
            )}
          </div>

          <input ref={chatFileRef} type="file" hidden accept=".pdf,.xlsx,.xls,.csv,.pptx,.docx" onChange={onChatFile} />
          <div className="chat-composer-wrap">
            <form className="chat-composer-bar" onSubmit={(e) => { e.preventDefault(); if (listening) { sendVoice(); } else { const v = draft.trim(); if (v) { setDraft(""); say(v); } } }}>
              <button type="button" className="composer-icon" title="Attach document" aria-label="Attach document" onClick={() => chatFileRef.current?.click()}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m21.4 11.1-8.5 8.5a5 5 0 0 1-7.1-7.1l9.2-9.2a3.3 3.3 0 0 1 4.7 4.7l-9.2 9.2a1.7 1.7 0 0 1-2.4-2.4l8.5-8.5" />
                </svg>
              </button>
              <input
                value={draft}
                onChange={(e) => { if (!listening) setDraft(e.target.value); }}
                placeholder={listening ? "Listening... speak now" : "Ask to InsightCast AI"}
                aria-label="Message"
                autoComplete="off"
                readOnly={listening}
              />
              <button type="button" className={`composer-icon ${listening ? "mic-active" : ""}`}
                title={listening ? "Stop & send" : "Voice input"}
                aria-label={listening ? "Stop and send voice input" : "Voice input"}
                onClick={listening ? sendVoice : toggleMic}>
                {listening ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <rect x="6" y="6" width="12" height="12" rx="2" />
                  </svg>
                ) : (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="9" y="2" width="6" height="12" rx="3" />
                    <path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8" />
                  </svg>
                )}
              </button>
              <button className="chat-send-btn" type="submit" aria-label="Send" title="Send message">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 19V5" />
                  <path d="m5 12 7-7 7 7" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  /* ---- Floating panel (non full-page) mode ---- */
  return (
    <>
      <div className="chatbot-msgs" ref={msgsRef}>
        {msgs.length === 0 && (
          <div className="chatbot-empty">
            <img src={robotImg} alt="Audio Intelligence" draggable="false" />
            <h3>Hi {role?.name?.split(" ")[0] || "there"}!</h3>
            <p>Ask me anything about your reports and insights.</p>
          </div>
        )}
        {msgs.map((m) =>
          m.who === "u" ? (
            <div className="msg u" key={m.id}>{m.text}</div>
          ) : (
            <div className="msg a" key={m.id}>
              {m.pending ? (
                <div className="typing"><i /><i /><i /></div>
              ) : (
                <>
                  {m.text}
                  {m.src && (
                    <small><Icon name="file" size={13} /> Source: {m.src}</small>
                  )}
                </>
              )}
            </div>
          )
        )}
      </div>
      <input ref={chatFileRef} type="file" hidden accept=".pdf,.xlsx,.xls,.csv,.pptx,.docx" onChange={onChatFile} />
      <form className="chatbot-composer" onSubmit={(e) => { e.preventDefault(); if (listening) { sendVoice(); } else { const v = draft.trim(); if (v) { setDraft(""); say(v); } } }}>
        <button type="button" className="composer-icon" title="Attach document" aria-label="Attach document" onClick={() => chatFileRef.current?.click()}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m21.4 11.1-8.5 8.5a5 5 0 0 1-7.1-7.1l9.2-9.2a3.3 3.3 0 0 1 4.7 4.7l-9.2 9.2a1.7 1.7 0 0 1-2.4-2.4l8.5-8.5" />
          </svg>
        </button>
        <input
          value={draft}
          onChange={(e) => { if (!listening) setDraft(e.target.value); }}
          placeholder={listening ? "Listening... speak now" : "Ask questions about your reports..."}
          aria-label="Message"
          autoComplete="off"
          readOnly={listening}
        />
        <button type="button" className={`composer-icon ${listening ? "mic-active" : ""}`}
          title={listening ? "Stop & send" : "Voice input"}
          aria-label={listening ? "Stop and send voice input" : "Voice input"}
          onClick={listening ? sendVoice : toggleMic}>
          {listening ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="6" width="12" height="12" rx="2" />
            </svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="9" y="2" width="6" height="12" rx="3" />
              <path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8" />
            </svg>
          )}
        </button>
        {!listening && (
          <button className="send" type="submit" aria-label="Send" title="Send message">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5" />
              <path d="m5 12 7-7 7 7" />
            </svg>
          </button>
        )}
      </form>
    </>
  );
};

/* ================================================================
   COMPARISON VIEW
   ================================================================ */
const ComparisonView = ({ reports: selectedReports, onClose }) => {
  if (selectedReports.length < 2) return null;
  const [a, b] = selectedReports;

  const mockKPIs = (r) => ({
    revenue: r.name.includes("Q1") || r.name.includes("FY26") ? "24.8 Cr" : "18.2 Cr",
    profit: r.name.includes("Q1") || r.name.includes("FY26") ? "4.6 Cr" : "3.1 Cr",
    growth: r.name.includes("Q1") || r.name.includes("FY26") ? "8.2%" : "12.6%",
    insights: r.insights,
    riskScore: r.name.includes("Q1") ? "Low (2.1)" : "Medium (4.2)",
  });

  const kA = mockKPIs(a);
  const kB = mockKPIs(b);

  return (
    <div className="card panel" style={{ animation: "up 0.35s ease-out" }}>
      <div className="panel-head">
        <h2>
          <span className="chip chip-blue sm"><Icon name="columns" size={16} /></span>
          Report Comparison
        </h2>
        <button className="round-btn" aria-label="Close comparison" onClick={onClose}>Close</button>
      </div>

      <div className="compare-grid">
        <div className="compare-card">
          <h3 style={{ fontSize: 14, margin: "0 0 12px", color: "var(--muted)" }}>{a.name}</h3>
          <div style={{ display: "grid", gap: 8 }}>
            {Object.entries(kA).map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                <span style={{ color: "var(--muted)", textTransform: "capitalize" }}>{k.replace(/([A-Z])/g, " $1")}</span>
                <b>{typeof v === "number" ? `${v} insights` : v}</b>
              </div>
            ))}
          </div>
        </div>
        <div className="compare-card">
          <h3 style={{ fontSize: 14, margin: "0 0 12px", color: "var(--muted)" }}>{b.name}</h3>
          <div style={{ display: "grid", gap: 8 }}>
            {Object.entries(kB).map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                <span style={{ color: "var(--muted)", textTransform: "capitalize" }}>{k.replace(/([A-Z])/g, " $1")}</span>
                <b>{typeof v === "number" ? `${v} insights` : v}</b>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trend Comparison SVG */}
      <div style={{ marginTop: 20 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Revenue Trend Comparison</h3>
        <svg viewBox="0 0 400 120" style={{ width: "100%", height: 120 }}>
          <line x1="40" y1="100" x2="380" y2="100" stroke="var(--line)" strokeWidth="1" />
          <line x1="40" y1="60" x2="380" y2="60" stroke="var(--line)" strokeWidth="0.5" strokeDasharray="4" />
          <line x1="40" y1="20" x2="380" y2="20" stroke="var(--line)" strokeWidth="0.5" strokeDasharray="4" />
          <polyline points="60,80 120,65 180,55 240,50 300,42 360,38" fill="none" stroke="#1F5F97" strokeWidth="2.5" strokeLinejoin="round" />
          <polyline points="60,85 120,78 180,70 240,62 300,58 360,52" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinejoin="round" strokeDasharray="6 3" />
          <text x="40" y="115" fill="var(--muted)" fontSize="10">Q1</text>
          <text x="120" y="115" fill="var(--muted)" fontSize="10">Q2</text>
          <text x="200" y="115" fill="var(--muted)" fontSize="10">Q3</text>
          <text x="280" y="115" fill="var(--muted)" fontSize="10">Q4</text>
        </svg>
        <div style={{ display: "flex", gap: 20, justifyContent: "center", fontSize: 12 }}>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 12, height: 3, background: "#1F5F97", borderRadius: 2 }} /> {a.name}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 12, height: 3, background: "#10b981", borderRadius: 2, borderTop: "1px dashed #10b981" }} /> {b.name}</span>
        </div>
      </div>

      {/* Executive Summary */}
      <div style={{ marginTop: 20, padding: 16, background: "var(--bg, #f4f6f9)", borderRadius: 12 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, margin: "0 0 8px" }}>Executive Summary</h3>
        <p style={{ fontSize: 13, color: "var(--muted)", margin: 0, lineHeight: 1.6 }}>
          {a.name} shows stronger revenue performance with higher overall profitability. {b.name} demonstrates
          better growth momentum with a higher growth rate. Risk assessment indicates {a.name} has a lower
          risk profile. Recommendation: Combine the growth strategies from {b.name} with the risk management
          approach of {a.name} for optimal results.
        </p>
      </div>
    </div>
  );
};


/* ================================================================
   AVATAR CROPPER — drag to position, zoom, then save
   ================================================================ */
/* ================================================================
   MAIN DASHBOARD COMPONENT
   ================================================================ */
export default function Dashboard({ initialRole, initialPage }) {
  /* ----- Core state ----- */
  const roleKey = initialRole || "finance";
  const [page, setPageRaw] = useState(initialPage || "dash");


  // Sync page to URL hash so refresh preserves it
  const setPage = (p) => {
    setPageRaw(p);
    window.history.replaceState(null, "", `/${roleKey}${p && p !== "dash" ? "/" + p : ""}`);
  };
  const [lang, setLang] = useState("English");
  const speed = 1;
  const [navOpen, setNavOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [query, setQuery] = useState("");
  const [profileImg, setProfileImg] = useState(null);
  const [cropSrc, setCropSrc] = useState(null); // raw image for cropper
  const profileFileRef = useRef(null);

  const onProfileFile = (e) => {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => setCropSrc(ev.target.result);
    reader.readAsDataURL(f);
  };

  /* ----- Upload state ----- */
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadStep, setUploadStep] = useState(-1);
  const [uploadProgress, setUploadProgress] = useState(0);

  /* ----- Audio page state ----- */
  const [audioReport, setAudioReport] = useState(null);

  /* ----- Comparison state ----- */
  const [compareSelected, setCompareSelected] = useState([]);
  const [comparing, setComparing] = useState(false);

  /* ----- Reports state (can add uploaded) ----- */
  const [reports, setReports] = useState(REPORTS);

  const toastTimer = useRef();
  const fileRef = useRef(null);
  const searchRef = useRef(null);

  const role = ROLES[roleKey];
  const navItems = NAV_CONFIG[roleKey] || NAV_CONFIG.finance;

  /* ----- Helper: visible departments ----- */
  const visible = useCallback((dept) => {
    if (role.dept === "All" || role.dept === "System") return true;
    return dept === role.dept;
  }, [role.dept]);

  /* ----- Toast ----- */
  const toast = (t) => {
    setToastMsg(t);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(""), 2400);
  };

  /* ----- Global key handlers ----- */
  useEffect(() => {
    const key = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (page === "reports" || page === "admin-reports" || page.startsWith("ceo-")) {
          searchRef.current?.focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [page]);

  /* ----- Upload simulation ----- */
  const [uploadDone, setUploadDone] = useState(false);
  useEffect(() => {
    if (uploadStep < 0 || uploadStep >= PROCESS_STEPS.length) return;
    const timer = setTimeout(() => {
      if (uploadStep < PROCESS_STEPS.length - 1) {
        setUploadStep((s) => s + 1);
        setUploadProgress((p) => Math.min(100, p + Math.floor(100 / PROCESS_STEPS.length)));
      } else {
        setUploadProgress(100);
        setUploadDone(true);
      }
    }, 1400);
    return () => clearTimeout(timer);
  }, [uploadStep]);

  /* ----- Filtered data ----- */
  const q = query.trim().toLowerCase();
  const filteredReports = reports.filter((r) => {
    const deptMatch = visible(r.dept);
    if (roleKey === "ceo") {
      if (page === "ceo-finance") return r.dept === "Finance";
      if (page === "ceo-sales") return r.dept === "Sales";
      if (page === "ceo-marketing") return r.dept === "Marketing";
      if (page === "ceo-operations") return r.dept === "Operations";
    }
    const searchMatch = !q || r.name.toLowerCase().includes(q) || r.dept.toLowerCase().includes(q);
    return deptMatch && searchMatch;
  });

  const initials = role.name.split(" ").map((w) => w[0]).join("");

  /* ----- Page navigation ----- */
  const navigate = (id) => {
    if (id === "_sep") return;
    if (id === "logout") { window.__navigate("/"); return; }
    setPage(id);
    setNavOpen(false);
    setComparing(false);
  };

  /* ----- File upload handler ----- */
  const handleFileUpload = (files) => {
    const f = files[0];
    if (!f) return;
    setUploadFile(f);
    setUploadStep(0);
    setUploadProgress(0);
    setUploadDone(false);

    const dept = role.dept === "All" || role.dept === "System" ? "General" : role.dept;
    const row = { name: f.name, dept, date: todayLabel(), status: 2, insights: 0, dur: 120 };
    setReports((r) => [row, ...r]);

    // Simulate completion
    setTimeout(() => {
      setReports((r) => r.map((x) => (x.name === f.name && x.status === 2 ? { ...x, status: 1, insights: 12 } : x)));
    }, 8500);
  };

  /* ----- File input handler ----- */
  const onFileInput = (e) => {
    handleFileUpload(e.target.files);
    e.target.value = "";
  };

  /* ----- Drag/drop handler ----- */
  const onDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleFileUpload(e.dataTransfer.files);
  };

  const onDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  /* ----- Comparison toggle ----- */
  const toggleCompareSelect = (r) => {
    setCompareSelected((prev) => {
      const exists = prev.find((x) => x.name === r.name);
      if (exists) return prev.filter((x) => x.name !== r.name);
      if (prev.length >= 2) return [prev[1], r];
      return [...prev, r];
    });
  };

  /* ================================================================
     RENDER: PAGE CONTENT
     ================================================================ */
  const renderPageContent = () => {
    /* ---- DASHBOARD ---- */
    if (page === "dash") return <DashboardHomePage roleKey={roleKey} role={role} navigate={navigate} filteredReports={filteredReports} toast={toast} setAudioReport={setAudioReport} Icon={Icon} StatCard={StatCard} />;

    /* ---- UPLOAD ---- */
    if (page === "upload") return <UploadPage onDrop={onDrop} onDragOver={onDragOver} fileRef={fileRef} Icon={Icon} uploadFile={uploadFile} uploadDone={uploadDone} uploadStep={uploadStep} uploadProgress={uploadProgress} ProcessingTracker={ProcessingTracker} setChatOpen={setChatOpen} toast={toast} setAudioReport={setAudioReport} role={role} navigate={navigate} />;

    /* ---- REPORTS (all role variants) ---- */
    if (page === "reports" || page === "admin-reports" || page.startsWith("ceo-")) return <ReportsPage page={page} roleKey={roleKey} reports={reports} q={q} filteredReports={filteredReports} Icon={Icon} toast={toast} setAudioReport={setAudioReport} navigate={navigate} toggleCompareSelect={toggleCompareSelect} />;

    /* ---- COMPARISON ---- */
    if (page === "comparison") return <ReportComparisonPage filteredReports={filteredReports} comparing={comparing} compareSelected={compareSelected} setComparing={setComparing} setCompareSelected={setCompareSelected} toggleCompareSelect={toggleCompareSelect} Icon={Icon} ComparisonView={ComparisonView} />;

    /* ---- AUDIO SUMMARIES ---- */
    if (page === "audio") return <AudioSummariesPage filteredReports={filteredReports} audioReport={audioReport} AudioPlayer={AudioPlayer} lang={lang} speed={speed} setAudioReport={setAudioReport} setLang={setLang} toast={toast} Icon={Icon} fmtTime={fmtTime} />;

    /* ---- AI CHATBOT (full page) ---- */
    if (page === "chat") return <ChatPage role={role} roleKey={roleKey} ChatPanel={ChatPanel} />;

    /* ---- ADMIN: USERS ---- */
    if (page === "admin-users") return <AdminUsersPage Icon={Icon} toast={toast} />;

    /* ---- ADMIN: ROLES ---- */
    if (page === "admin-roles") return <AdminRolesPage Icon={Icon} toast={toast} />;

    /* ---- ADMIN: AGENT MONITORING ---- */
    if (page === "admin-agents") return <AdminAgentMonitoringPage Icon={Icon} />;

    /* ---- ADMIN: SYSTEM LOGS ---- */
    if (page === "admin-logs") return <AdminSystemLogsPage Icon={Icon} toast={toast} Dropdown={Dropdown} />;

    /* ---- ADMIN: ANALYTICS ---- */
    if (page === "admin-analytics") return <AdminAnalyticsPage Icon={Icon} toast={toast} StatCard={StatCard} />;

    /* ---- CEO: ORGANIZATION INSIGHTS ---- */
    if (page === "org-insights") return <OrganizationInsightsPage Icon={Icon} />;

    /* ---- PROFILE ---- */
    if (page === "profile") return <ProfilePage role={role} profileImg={profileImg} profileFileRef={profileFileRef} initials={initials} Icon={Icon} />;

    /* ---- FALLBACK ---- */
    return (
      <div style={{ padding: 40, textAlign: "center" }}>
        <Icon name="file" size={48} stroke={1.5} />
        <h2 style={{ marginTop: 16 }}>Page coming soon</h2>
        <p style={{ color: "var(--muted)" }}>This section is under development.</p>
        <button className="btn-solid" onClick={() => setPage("dash")}>Back to Dashboard</button>
      </div>
    );
  };

  /* ================================================================
     RENDER: MAIN LAYOUT
     ================================================================ */
  return (
    <div className={`app ${page === "chat" ? "app-chat" : ""}`} data-theme="light">
      <input ref={fileRef} type="file" hidden accept=".pdf,.xlsx,.xls,.csv,.pptx,.docx" onChange={onFileInput} />
      {navOpen && <div className="scrim" onClick={() => setNavOpen(false)} />}

      {/* ---- SIDEBAR ---- */}
      <aside className={`sidebar ${navOpen ? "open" : ""} ${sidebarCollapsed ? "collapsed" : ""}`}>
        <div className="brand">
          <span className="brand-logo-frame">
            <img src={cloudthatLogo} alt="CloudThat" />
          </span>
          <span className="brand-name">InsightCast <b>AI</b></span>
          <button
            type="button"
            className={`sidebar-toggle${sidebarCollapsed ? "" : " sidebar-toggle-close"}`}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setSidebarCollapsed((collapsed) => !collapsed)}
          >
            {sidebarCollapsed ? (
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            ) : (
              <svg className="sidebar-toggle-x" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                <path d="m18 6-12 12M6 6l12 12" />
              </svg>
            )}
          </button>
        </div>

        <nav className="nav">
          {navItems.map((n) => {
            if (n.id === "_sep") {
              return <div key="_sep" className="sidebar-spacer" style={{ borderTop: "1px solid rgba(255,255,255,0.1)", margin: "8px 0" }} />;
            }
            if (n.id === "logout") {
              return (
                <a key="logout" href="#" title="Logout" className="nav-item logout" onClick={(e) => { e.preventDefault(); navigate("logout"); }}>
                  <NavIcon name={n.icon} size={19} />
                  <span>{n.label}</span>
                </a>
              );
            }
            return (
              <a
                key={n.id}
                href="#"
                title={n.label}
                className={`nav-item ${page === n.id ? "active" : ""}`}
                onClick={(e) => { e.preventDefault(); navigate(n.id); }}
              >
                <NavIcon name={n.icon} size={19} />
                <span>{n.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="sidebar-spacer" />
        <div className="sidebar-account">
          <input ref={profileFileRef} type="file" hidden accept="image/*" onChange={onProfileFile} />
          <button
            type="button"
            className="sidebar-account-profile"
            aria-label={`${role.name}, ${role.title}`}
            title={`${role.name} · ${role.title}`}
            onClick={() => { navigate("profile"); }}
          >
            <span className="avatar sidebar-account-avatar">
              {profileImg ? <img src={profileImg} alt="" /> : initials}
              <span className="avatar-status" aria-label="Online" />
            </span>
            <span className="sidebar-account-copy">
              <strong>{role.name}</strong>
              <small>{role.title}</small>
            </span>
          </button>
          <div className="sidebar-account-actions">
            <button className="sidebar-account-logout" aria-label="Logout" title="Logout" onClick={() => { window.__navigate("/"); }}>
              <NavIcon name="logout" size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* ---- MAIN AREA ---- */}
      <div className="main">
        {/* ---- TOP BAR ---- */}
        <header className="topbar">
          <button className="icon-btn menu-btn" aria-label="Menu" onClick={() => setNavOpen(true)}>Menu</button>

          {(page === "reports" || page === "admin-reports" || page.startsWith("ceo-")) && (
            <label className="search reports-search">
              <Icon name="search" size={18} />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search reports..."
                aria-label="Search reports"
              />
            </label>
          )}

        </header>

        {/* ---- CONTENT AREA ---- */}
        <div className="content">
          <div className="center">
            {renderPageContent()}
          </div>
        </div>
      </div>

      {/* ---- FLOATING CHATBOT ---- */}
      {page !== "chat" && (
        <>
          {chatOpen && <div className="chatbot-scrim" onClick={() => setChatOpen(false)} />}
          <div className={`chatbot-panel${chatOpen ? " open" : ""}`}>
            <div className="chatbot-panel-head">
              <img src={robotImg} alt="" style={{ width: 32, height: 32, borderRadius: 8, objectFit: "cover" }} />
              <div style={{ flex: 1 }}>
                <strong>Audio Intelligence</strong>
                <small><i className="online-dot" />Online</small>
              </div>
              <button className="chatbot-panel-btn" title="Open full chat" onClick={() => { setChatOpen(false); navigate("chat"); }}>Open chat</button>
              <button className="chatbot-panel-btn" title="Close" onClick={() => setChatOpen(false)}>Close</button>
            </div>
            <ChatPanel role={role} roleKey={roleKey} />
          </div>
        </>
      )}


      {/* ---- TOAST ---- */}
      {/* Avatar cropper modal */}
      {cropSrc && (
        <AvatarCropper
          src={cropSrc}
          onSave={(dataUrl) => { setProfileImg(dataUrl); setCropSrc(null); toast("Profile photo updated"); }}
          onCancel={() => setCropSrc(null)}
        />
      )}

      <div className={`toast ${toastMsg ? "on" : ""}`} role="status">{toastMsg}</div>
    </div>
  );
}
