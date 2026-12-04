import React, { useState, useEffect, useRef, useCallback } from "react";
import "./Dashboard.css";
import "./Dashboard.features.css";
import "./Dashboard.animations.css";
import robotImg from "./chatbot-robot.png";
import cloudthatLogo from "./cloudthat-logo.png";

/* ================================================================
   ICON SYSTEM (inline SVG, zero dependencies)
   ================================================================ */
const PATHS = {
  home: "M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z",
  upload: "M12 16V4M7 9l5-5 5 5M4 20h16",
  history: "M12 7v5l3 2",
  audio: "M4 10v4M8 6v12M12 3v18M16 8v8M20 11v2",
  chat: "M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  settings:
    "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18",
  moon: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z",
  sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5",
  bell: "M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0",
  file: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h6",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  headphones: "M3 14v-2a9 9 0 0 1 18 0v2M3 14h4v6H5a2 2 0 0 1-2-2zM21 14h-4v6h2a2 2 0 0 0 2-2z",
  download: "M12 4v12M7 11l5 5 5-5M4 20h16",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
  check: "M5 12l5 5L20 7",
  cloud: "M7 18a5 5 0 0 1-.5-9.9A6 6 0 0 1 18 9a4.5 4.5 0 0 1 0 9zM12 16v-5M9.5 13.5L12 11l2.5 2.5",
  arrowRight: "M5 12h14M13 6l6 6-6 6",
  chevronRight: "M9 6l6 6-6 6",
  chevronLeft: "M15 6l-6 6 6 6",
  chevronDown: "M6 9l6 6 6-6",
  clip: "M21 11l-9 9a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8",
  send: "M22 2L11 13M22 2l-7 20-4-9-9-4z",
  up: "M12 19V5M5 12l7-7 7 7",
  dots: "M12 5v.01M12 12v.01M12 19v.01",
  x: "M6 6l12 12M18 6L6 18",
  menu: "M4 6h16M4 12h16M4 18h16",
  play: "M7 4l13 8-13 8z",
  pause: "M7 4h4v16H7zM13 4h4v16h-4z",
  trend: "M4 16l5-5 4 4 7-8M15 7h5v5",
  alert: "M12 3l10 18H2zM12 10v4M12 17h.01",
  coin: "M12 3v18M16 7c0-2-2-3-4-3s-4 1-4 3 2 3 4 4 4 2 4 4-2 3-4 3-4-1-4-3",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  panel: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM9 5v14",
  columns: "M12 3v18M3 3h18v18H3zM3 9h18M3 15h18",
  megaphone: "M3 11v2a1 1 0 0 0 1 1h3l5 5V5L7 10H4a1 1 0 0 0-1 1zM16 7c1.5 1 2.5 3 2.5 5s-1 4-2.5 5",
  building: "M3 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M13 21V9a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12M7 9h2M7 13h2M7 17h2M16 11h2M16 15h2M16 19h2",
  users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  shield: "M12 2l8 4v6c0 5.5-3.8 10-8 11-4.2-1-8-5.5-8-11V6z",
  activity: "M22 12h-4l-3 9L9 3l-3 9H2",
  terminal: "M4 17l6-6-6-6M12 19h8",
  barChart: "M4 20h16M6 16V8M10 16V4M14 16v-5M18 16V7",
  dollar: "M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  trendUp: "M23 6l-9.5 9.5-5-5L1 18M17 6h6v6",
  drag: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M12 18v-6M9 15l3-3 3 3",
  processor: "M6 4v16M18 4v16M4 6h16M4 18h16M4 10h16M4 14h16",
  hash: "M4 9h16M4 15h16M10 3v18M14 3v18",
  inbox: "M22 12H2M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
  refresh: "M23 4v6h-6M1 20v-6h6M3.5 9A9 9 0 0 1 20.5 9M20.5 15a9 9 0 0 1-17 0",
  minus: "M5 12h14",
  plus: "M12 5v14M5 12h14",
  arrowDown: "M12 5v14M19 12l-7 7-7-7",
  copy: "M20 9h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1",
  filter: "M22 3H2l8 9.5V19l4 2v-8.5z",
  link: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
  mic: "M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8",
  clip: "M21 11l-9 9a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8",
};

const FILLED = { play: true, pause: true };

const Icon = ({ name, size = 18, stroke = 2, className = "" }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={FILLED[name] ? "currentColor" : "none"}
    stroke={FILLED[name] ? "none" : "currentColor"}
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {name === "history" && <circle cx="12" cy="12" r="9" />}
    <path d={PATHS[name] || ""} />
  </svg>
);

/* ================================================================
   ROLE / PROFILE DATA
   ================================================================ */
const ROLES = {
  finance: { name: "Priya Sharma", title: "Finance Manager", dept: "Finance" },
  sales: { name: "Arjun Rao", title: "Sales Manager", dept: "Sales" },
  marketing: { name: "Neha Kapoor", title: "Marketing Manager", dept: "Marketing" },
  operations: { name: "Meera Nair", title: "Operations Manager", dept: "Operations" },
  ceo: { name: "Rohan Mehta", title: "CEO", dept: "All" },
  admin: { name: "Vikram Singh", title: "System Admin", dept: "System" },
};

/* ================================================================
   NAVIGATION per role
   ================================================================ */
const NAV_CONFIG = {
  finance: [
    { id: "dash", label: "Dashboard", icon: "home" },
    { id: "upload", label: "Upload Reports", icon: "upload" },
    { id: "reports", label: "Financial Reports", icon: "file" },
    { id: "comparison", label: "Report Comparison", icon: "columns" },
    { id: "audio", label: "Audio Summaries", icon: "headphones" },
    { id: "chat", label: "AI Chatbot", icon: "chat" },
    { id: "settings", label: "Settings", icon: "settings" },
  ],
  sales: [
    { id: "dash", label: "Dashboard", icon: "home" },
    { id: "upload", label: "Upload Reports", icon: "upload" },
    { id: "reports", label: "Sales Reports", icon: "file" },
    { id: "comparison", label: "Report Comparison", icon: "columns" },
    { id: "audio", label: "Audio Summaries", icon: "headphones" },
    { id: "chat", label: "AI Chatbot", icon: "chat" },
    { id: "settings", label: "Settings", icon: "settings" },
  ],
  marketing: [
    { id: "dash", label: "Dashboard", icon: "home" },
    { id: "upload", label: "Upload Reports", icon: "upload" },
    { id: "reports", label: "Marketing Reports", icon: "file" },
    { id: "comparison", label: "Report Comparison", icon: "columns" },
    { id: "audio", label: "Audio Summaries", icon: "headphones" },
    { id: "chat", label: "AI Chatbot", icon: "chat" },
    { id: "settings", label: "Settings", icon: "settings" },
  ],
  operations: [
    { id: "dash", label: "Dashboard", icon: "home" },
    { id: "upload", label: "Upload Reports", icon: "upload" },
    { id: "reports", label: "Operations Reports", icon: "file" },
    { id: "comparison", label: "Report Comparison", icon: "columns" },
    { id: "audio", label: "Audio Summaries", icon: "headphones" },
    { id: "chat", label: "AI Chatbot", icon: "chat" },
    { id: "settings", label: "Settings", icon: "settings" },
  ],
  ceo: [
    { id: "dash", label: "Dashboard", icon: "home" },
    { id: "ceo-finance", label: "Finance", icon: "dollar" },
    { id: "ceo-sales", label: "Sales", icon: "trendUp" },
    { id: "ceo-marketing", label: "Marketing", icon: "megaphone" },
    { id: "ceo-operations", label: "Operations", icon: "processor" },
    { id: "comparison", label: "Report Comparison", icon: "columns" },
    { id: "audio", label: "Audio Summaries", icon: "headphones" },
    { id: "chat", label: "AI Chatbot", icon: "chat" },
    { id: "org-insights", label: "Organization Insights", icon: "building" },
    { id: "settings", label: "Settings", icon: "settings" },
  ],
  admin: [
    { id: "dash", label: "Dashboard", icon: "home" },
    { id: "admin-users", label: "Users", icon: "users" },
    { id: "admin-roles", label: "Roles", icon: "shield" },
    { id: "admin-reports", label: "Reports", icon: "file" },
    { id: "admin-agents", label: "Agent Monitoring", icon: "activity" },
    { id: "admin-logs", label: "System Logs", icon: "terminal" },
    { id: "admin-analytics", label: "Analytics", icon: "barChart" },
    { id: "settings", label: "Settings", icon: "settings" },
  ],
};

/* ================================================================
   KPI DATA per role
   ================================================================ */
const KPI_DATA = {
  finance: [
    { label: "Total Financial Reports", value: "48", delta: "+12.4%", positive: true, icon: "file", tone: "blue" },
    { label: "Revenue", value: "\u20B924.8 Cr", delta: "+8.2%", positive: true, icon: "trendUp", tone: "green" },
    { label: "Profit Margin", value: "18.4%", delta: "-1.2%", positive: false, icon: "coin", tone: "purple" },
    { label: "Operating Cost", value: "\u20B912.6 Cr", delta: "+5.1%", positive: false, icon: "chart", tone: "amber" },
    { label: "Budget Variance", value: "3.2%", delta: "-0.8%", positive: true, icon: "activity", tone: "indigo" },
  ],
  sales: [
    { label: "Total Sales Reports", value: "36", delta: "+15.3%", positive: true, icon: "file", tone: "blue" },
    { label: "Sales Revenue", value: "\u20B918.2 Cr", delta: "+12.6%", positive: true, icon: "trendUp", tone: "green" },
    { label: "Sales Growth", value: "14.2%", delta: "+3.4%", positive: true, icon: "trend", tone: "purple" },
    { label: "Conversion Rate", value: "24.8%", delta: "+2.1%", positive: true, icon: "check", tone: "indigo" },
    { label: "Top Region", value: "South India", delta: "", positive: true, icon: "globe", tone: "amber" },
  ],
  marketing: [
    { label: "Campaign ROI", value: "340%", delta: "+28.5%", positive: true, icon: "trendUp", tone: "green" },
    { label: "Customer Acquisition Cost", value: "\u20B91,240", delta: "-12.3%", positive: true, icon: "coin", tone: "blue" },
    { label: "Lead Conversion Rate", value: "18.6%", delta: "+4.2%", positive: true, icon: "check", tone: "purple" },
    { label: "Marketing Spend", value: "\u20B94.2 Cr", delta: "+8.7%", positive: false, icon: "chart", tone: "amber" },
  ],
  operations: [
    { label: "Total Operational Reports", value: "29", delta: "+9.8%", positive: true, icon: "file", tone: "blue" },
    { label: "Productivity Score", value: "87.4", delta: "+3.2", positive: true, icon: "activity", tone: "green" },
    { label: "Completion Rate", value: "94.2%", delta: "+1.8%", positive: true, icon: "check", tone: "purple" },
    { label: "Resource Utilization", value: "82.6%", delta: "+4.5%", positive: true, icon: "chart", tone: "indigo" },
    { label: "Operational Efficiency", value: "91.3%", delta: "+2.7%", positive: true, icon: "trend", tone: "amber" },
  ],
  ceo: [
    { label: "Total Reports", value: "156", delta: "+14.2%", positive: true, icon: "file", tone: "blue" },
    { label: "Revenue", value: "\u20B952.4 Cr", delta: "+10.8%", positive: true, icon: "trendUp", tone: "green" },
    { label: "Profit", value: "\u20B99.6 Cr", delta: "+6.4%", positive: true, icon: "coin", tone: "purple" },
    { label: "Growth Rate", value: "12.8%", delta: "+2.1%", positive: true, icon: "trend", tone: "indigo" },
    { label: "Risk Score", value: "Low (2.4/10)", delta: "", positive: true, icon: "shield", tone: "green" },
  ],
  admin: [
    { label: "Total Users", value: "142", delta: "+18.2%", positive: true, icon: "users", tone: "blue" },
    { label: "Active Users", value: "98", delta: "+12.4%", positive: true, icon: "activity", tone: "green" },
    { label: "Reports Uploaded", value: "847", delta: "+22.6%", positive: true, icon: "file", tone: "purple" },
    { label: "Audio Generated", value: "634", delta: "+28.4%", positive: true, icon: "headphones", tone: "indigo" },
    { label: "AI Queries", value: "2,841", delta: "+34.2%", positive: true, icon: "chat", tone: "amber" },
    { label: "Storage", value: "42.8 GB", delta: "+15.6%", positive: false, icon: "cloud", tone: "blue" },
  ],
};

/* ================================================================
   REPORTS DATA
   ================================================================ */
const REPORTS = [
  { name: "Financial_Q1_Report.pdf", dept: "Finance", date: "12 Nov 2026", status: 1, insights: 24, dur: 134 },
  { name: "Budget_vs_Actual_Oct.pdf", dept: "Finance", date: "09 Nov 2026", status: 1, insights: 16, dur: 102 },
  { name: "Cash_Flow_Analysis.pdf", dept: "Finance", date: "05 Nov 2026", status: 1, insights: 19, dur: 118 },
  { name: "Tax_Compliance_Q3.pdf", dept: "Finance", date: "01 Nov 2026", status: 2, insights: 0, dur: 96 },
  { name: "Sales_Report_July.pdf", dept: "Sales", date: "10 Nov 2026", status: 1, insights: 18, dur: 108 },
  { name: "Regional_Performance_FY26.pdf", dept: "Sales", date: "03 Nov 2026", status: 1, insights: 22, dur: 120 },
  { name: "Pipeline_Analysis_Q3.pdf", dept: "Sales", date: "28 Oct 2026", status: 3, insights: 0, dur: 115 },
  { name: "Deal_Closure_Report.pdf", dept: "Sales", date: "22 Oct 2026", status: 1, insights: 14, dur: 91 },
  { name: "Campaign_ROI_Analysis.pdf", dept: "Marketing", date: "11 Nov 2026", status: 1, insights: 20, dur: 125 },
  { name: "SEO_Performance_Q3.pdf", dept: "Marketing", date: "06 Nov 2026", status: 1, insights: 15, dur: 98 },
  { name: "Social_Media_Metrics.pdf", dept: "Marketing", date: "02 Nov 2026", status: 2, insights: 0, dur: 110 },
  { name: "Brand_Awareness_Study.pdf", dept: "Marketing", date: "25 Oct 2026", status: 1, insights: 17, dur: 130 },
  { name: "Operations_Review_Q3.pdf", dept: "Operations", date: "08 Nov 2026", status: 1, insights: 15, dur: 116 },
  { name: "Supply_Chain_Analysis.pdf", dept: "Operations", date: "04 Nov 2026", status: 1, insights: 21, dur: 140 },
  { name: "Inventory_Report_Oct.pdf", dept: "Operations", date: "30 Oct 2026", status: 3, insights: 0, dur: 95 },
  { name: "Quality_Metrics_Q3.pdf", dept: "Operations", date: "24 Oct 2026", status: 1, insights: 13, dur: 88 },
];

const STATUS_MAP = {
  1: { cls: "processed", label: "Processed" },
  2: { cls: "analyzing", label: "Analyzing" },
  3: { cls: "queued", label: "Queued" },
};

/* ================================================================
   INSIGHTS per department
   ================================================================ */
const INSIGHTS_DATA = {
  Finance: [
    { title: "Revenue Analysis", text: "Revenue increased by 12% compared to last quarter. Top performing region: South India." },
    { title: "Profit Performance", text: "Net margin at 18.4%, down 1.2 pts. Marketing spend up 14% in Q4." },
    { title: "Cash Flow Trends", text: "Operating cash flow improved by 8.6%. Working capital cycle reduced by 3 days." },
    { title: "Risk Assessment", text: "Foreign exchange exposure increased. Interest rate sensitivity flagged for review." },
  ],
  Sales: [
    { title: "Sales Trends", text: "Enterprise deals up 21% month on month. SMB pipeline softening in the North." },
    { title: "Regional Performance", text: "South India drove most of July growth. Western region showing 15% decline." },
    { title: "Pipeline Health", text: "Pipeline value increased to 3.2x coverage. Average deal cycle reduced by 5 days." },
    { title: "Recommendations", text: "Expand South India sales capacity. Shift campaign budget to top 3 channels." },
  ],
  Marketing: [
    { title: "Campaign Performance", text: "Digital campaigns showed 340% ROI. Email campaigns conversion rate at 4.8%." },
    { title: "Channel Analysis", text: "Social media engagement up 45%. Search ads CPC down 12% with same quality." },
    { title: "Conversion Insights", text: "Landing page conversion improved to 18.6%. Mobile conversions up 32% YoY." },
    { title: "ROI Optimization", text: "Recommended shifting 20% budget from print to digital. Expected ROI boost: 85%." },
  ],
  Operations: [
    { title: "Risk Assessment", text: "Cost overrun risk in 2 departments. Vendor concentration flagged for mitigation." },
    { title: "Efficiency Analysis", text: "On-time delivery at 94%, up 3 pts. Processing time reduced by 15%." },
    { title: "Resource Optimization", text: "Warehouse utilization reached 87%. Staff allocation efficiency at 91.3%." },
    { title: "Quality Metrics", text: "Defect rate down to 0.8%. Customer satisfaction score at 4.6/5." },
  ],
};

/* ================================================================
   TIMELINE / ACTIVITIES
   ================================================================ */
const TIMELINE = [
  { dept: "Finance", kind: "ok", title: "Report Processed", file: "Financial_Q1_Report.pdf", when: "2 minutes ago" },
  { dept: "Finance", kind: "au", title: "Audio Summary Generated", file: "Budget_vs_Actual_Oct.pdf", when: "1 hour ago" },
  { dept: "Sales", kind: "ok", title: "Report Processed", file: "Sales_Report_July.pdf", when: "3 hours ago" },
  { dept: "Sales", kind: "up", title: "New Report Uploaded", file: "Regional_Performance_FY26.pdf", when: "5 hours ago" },
  { dept: "Marketing", kind: "ok", title: "Report Processed", file: "Campaign_ROI_Analysis.pdf", when: "6 hours ago" },
  { dept: "Marketing", kind: "au", title: "Audio Summary Generated", file: "SEO_Performance_Q3.pdf", when: "Yesterday" },
  { dept: "Operations", kind: "ok", title: "Report Processed", file: "Operations_Review_Q3.pdf", when: "Yesterday" },
  { dept: "Operations", kind: "up", title: "New Report Uploaded", file: "Quality_Metrics_Q3.pdf", when: "2 days ago" },
  { dept: "System", kind: "up", title: "User Registration", file: "new_user@company.com", when: "1 hour ago" },
  { dept: "System", kind: "ok", title: "Agent Online", file: "Supervisor Agent", when: "30 min ago" },
];

const TL_STYLE = {
  ok: { icon: "check", tone: "green" },
  au: { icon: "audio", tone: "blue" },
  up: { icon: "cloud", tone: "purple" },
};

/* ================================================================
   ADMIN DATA
   ================================================================ */
const AGENTS = [
  { name: "Supervisor Agent", model: "Nova Lite Pro v2", status: "Online", desc: "Orchestrates all Strands agent workflows", uptime: "99.8%", queries: 2841, errorRate: "0.02%", lastActive: "Just now", icon: "activity" },
  { name: "Preprocessing Agent", model: "Nova Lite", status: "Processing", desc: "Document parsing, text & table extraction", uptime: "99.2%", queries: 847, errorRate: "0.14%", lastActive: "12s ago", icon: "search" },
  { name: "KPI & Calculation Agent", model: "Nova Lite", status: "Online", desc: "KPI extraction, metric calculation & analysis", uptime: "99.5%", queries: 1256, errorRate: "0.08%", lastActive: "2 min ago", icon: "trend" },
  { name: "Audio & Summary Agent", model: "Nova Lite", status: "Idle", desc: "Generates audio summaries via Amazon Polly + Translate", uptime: "98.9%", queries: 634, errorRate: "0.21%", lastActive: "8 min ago", icon: "headphones" },
  { name: "Q&A / RAG Agent", model: "Titan Text v2", status: "Online", desc: "Embedding generation & retrieval-augmented Q&A", uptime: "99.7%", queries: 2841, errorRate: "0.05%", lastActive: "30s ago", icon: "chat" },
];

const AGENT_PIPELINE = [
  { from: "S3 Upload", to: "Supervisor Agent" },
  { from: "Supervisor Agent", to: "Preprocessing Agent" },
  { from: "Preprocessing Agent", to: "KPI & Calculation Agent" },
  { from: "KPI & Calculation Agent", to: "Audio & Summary Agent" },
  { from: "Audio & Summary Agent", to: "S3 Output" },
];

const ADMIN_USERS = [
  { name: "Priya Sharma", email: "priya@insightcast.ai", role: "Finance Manager", dept: "Finance", status: "Active", lastLogin: "2 min ago", reports: 48, queries: 312 },
  { name: "Arjun Rao", email: "arjun@insightcast.ai", role: "Sales Manager", dept: "Sales", status: "Active", lastLogin: "1 hr ago", reports: 36, queries: 248 },
  { name: "Neha Kapoor", email: "neha@insightcast.ai", role: "Marketing Manager", dept: "Marketing", status: "Active", lastLogin: "3 hrs ago", reports: 28, queries: 186 },
  { name: "Meera Nair", email: "meera@insightcast.ai", role: "Operations Manager", dept: "Operations", status: "Active", lastLogin: "5 hrs ago", reports: 29, queries: 164 },
  { name: "Rohan Mehta", email: "rohan@insightcast.ai", role: "CEO", dept: "All", status: "Active", lastLogin: "15 min ago", reports: 156, queries: 520 },
  { name: "Vikram Singh", email: "vikram@insightcast.ai", role: "System Admin", dept: "System", status: "Active", lastLogin: "Just now", reports: 0, queries: 42 },
  { name: "Anjali Desai", email: "anjali@insightcast.ai", role: "Finance Analyst", dept: "Finance", status: "Inactive", lastLogin: "3 days ago", reports: 12, queries: 68 },
  { name: "Rahul Verma", email: "rahul@insightcast.ai", role: "Sales Executive", dept: "Sales", status: "Active", lastLogin: "2 hrs ago", reports: 22, queries: 148 },
  { name: "Kavita Reddy", email: "kavita@insightcast.ai", role: "Marketing Analyst", dept: "Marketing", status: "Active", lastLogin: "4 hrs ago", reports: 18, queries: 92 },
  { name: "Suresh Kumar", email: "suresh@insightcast.ai", role: "Operations Analyst", dept: "Operations", status: "Inactive", lastLogin: "1 week ago", reports: 8, queries: 34 },
];

const ADMIN_ROLE_DEFS = [
  { name: "CEO", users: 1, desc: "Complete access to all departments and reports", perms: { dashboard: true, upload: true, reports: true, comparison: true, audio: true, chat: true, admin: false } },
  { name: "Finance Manager", users: 12, desc: "Access to financial reports and insights", perms: { dashboard: true, upload: true, reports: true, comparison: true, audio: true, chat: true, admin: false } },
  { name: "Sales Manager", users: 18, desc: "Access to sales reports and pipelines", perms: { dashboard: true, upload: true, reports: true, comparison: true, audio: true, chat: true, admin: false } },
  { name: "Marketing Manager", users: 14, desc: "Access to marketing campaigns and analytics", perms: { dashboard: true, upload: true, reports: true, comparison: true, audio: true, chat: true, admin: false } },
  { name: "Operations Manager", users: 10, desc: "Access to operations and supply chain data", perms: { dashboard: true, upload: true, reports: true, comparison: true, audio: true, chat: true, admin: false } },
  { name: "System Admin", users: 3, desc: "Full system access including user & agent management", perms: { dashboard: true, upload: true, reports: true, comparison: true, audio: true, chat: true, admin: true } },
];

const PERM_LABELS = { dashboard: "Dashboard", upload: "Upload Reports", reports: "View Reports", comparison: "Report Comparison", audio: "Audio Summaries", chat: "AI Chatbot", admin: "Admin Panel" };

const SYSTEM_LOGS = [
  { time: "14:32:18", level: "INFO", source: "Supervisor Agent", message: "Report processing pipeline initiated for Financial_Q1_Report.pdf" },
  { time: "14:31:45", level: "INFO", source: "Preprocessing Agent", message: "Document parsed: 48 pages, 12 tables, 6 charts extracted" },
  { time: "14:31:02", level: "INFO", source: "Lambda", message: "S3 trigger received for s3://insightcast-docs/uploads/Financial_Q1_Report.pdf" },
  { time: "14:30:22", level: "WARN", source: "Audio Agent", message: "Hindi TTS model loaded with fallback pronunciation dictionary" },
  { time: "14:29:48", level: "INFO", source: "Amazon Translate", message: "Translation completed: English → Hindi (2,840 chars)" },
  { time: "14:28:10", level: "INFO", source: "KPI Agent", message: "24 KPIs extracted from Financial_Q1_Report.pdf" },
  { time: "14:27:33", level: "INFO", source: "Titan Embedding", message: "Generated 128 embeddings, stored to S3 vector store" },
  { time: "14:25:33", level: "ERROR", source: "Q&A Agent", message: "Embedding generation timeout for oversized document chunk (retrying with smaller chunks)" },
  { time: "14:24:16", level: "INFO", source: "DynamoDB", message: "Document metadata updated: status=PROCESSING, step=KPI_EXTRACTION" },
  { time: "14:22:01", level: "INFO", source: "Supervisor Agent", message: "Audio summary generation complete for Budget_vs_Actual_Oct.pdf" },
  { time: "14:21:12", level: "INFO", source: "S3", message: "Audio file stored: s3://insightcast-audio/en/Budget_vs_Actual_Oct.mp3 (2.4 MB)" },
  { time: "14:20:44", level: "WARN", source: "API Gateway", message: "Rate limit approaching for endpoint /api/documents (82% of 1000 req/min)" },
  { time: "14:18:44", level: "INFO", source: "Cognito", message: "User login: priya@insightcast.ai (Finance Manager) from 192.168.1.42" },
  { time: "14:17:30", level: "INFO", source: "CloudWatch", message: "Alarm reset: Lambda concurrent executions back to normal (12/100)" },
  { time: "14:15:20", level: "INFO", source: "S3", message: "Scheduled backup completed: 42.8 GB archived to insightcast-backups" },
  { time: "14:12:08", level: "ERROR", source: "Lambda", message: "Function insightcast-process timed out after 300s — document too large (248 pages)" },
  { time: "14:10:55", level: "INFO", source: "Cognito", message: "New user registered: kavita@insightcast.ai (Marketing Analyst)" },
  { time: "14:08:22", level: "WARN", source: "Secret Manager", message: "API key rotation scheduled for Bedrock endpoint in 7 days" },
  { time: "14:05:14", level: "INFO", source: "Supervisor Agent", message: "Pipeline complete: Regional_Performance_FY26.pdf — 22 KPIs, 4 audio summaries generated" },
  { time: "14:02:00", level: "INFO", source: "CloudTrail", message: "IAM role insightcast-lambda-exec assumed by Lambda function" },
];

/* ================================================================
   CEO DATA
   ================================================================ */
const CEO_DEPT_REVENUE = [
  { dept: "Finance", revenue: 24.8, profit: 4.6, growth: 8.2 },
  { dept: "Sales", revenue: 18.2, profit: 3.1, growth: 12.6 },
  { dept: "Marketing", revenue: 5.2, profit: 1.2, growth: 15.3 },
  { dept: "Operations", revenue: 4.2, profit: 0.7, growth: 9.8 },
];

const CEO_RECOMMENDATIONS = [
  { title: "Expand South India Sales", priority: "High", impact: "Potential 18% revenue increase", dept: "Sales" },
  { title: "Optimize Marketing Channels", priority: "Medium", impact: "Expected 25% cost reduction", dept: "Marketing" },
  { title: "Diversify Vendor Base", priority: "High", impact: "Reduce concentration risk by 40%", dept: "Operations" },
  { title: "Review Q4 Budget Allocation", priority: "Medium", impact: "Align spend with growth areas", dept: "Finance" },
];

/* ================================================================
   NOTIFICATIONS
   ================================================================ */
const NOTIFICATIONS = [
  { title: "Report analysis complete", sub: "Sales_Report_July.pdf - 2 min ago" },
  { title: "Hindi audio summary ready", sub: "Financial_Q1_Report.pdf - 1 hr ago" },
  { title: "Risk alert detected", sub: "Operations_Review_Q3.pdf - Yesterday" },
];

const LANGS = ["English", "Hindi", "Kannada", "Telugu"];

/* speech-like audio envelope for the player (deterministic, 120 thin bars) */
const EQ_COUNT = 120;
const EQ_BARS = Array.from({ length: EQ_COUNT }, (_, i) => {
  const r = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
  const phrase = 0.55 + 0.45 * Math.sin(i * 0.21) * Math.cos(i * 0.067 + 1.3);
  return Math.round(5 + 27 * Math.abs(phrase) * (0.35 + 0.65 * r));
});

/* ================================================================
   HELPERS
   ================================================================ */
const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s) % 60).padStart(2, "0")}`;
const todayLabel = () =>
  new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

/* ================================================================
   SPARKLINE SVG
   ================================================================ */
const SPARK_PTS = {
  blue: [28, 26, 24, 25, 20, 18, 12, 14, 6],
  green: [28, 24, 26, 20, 22, 14, 16, 8, 6],
  indigo: [28, 27, 22, 24, 18, 20, 12, 14, 7],
  purple: [28, 26, 27, 20, 22, 15, 17, 9, 5],
  amber: [25, 23, 26, 18, 20, 15, 12, 10, 8],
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
   HERO MIC ARTWORK
   ================================================================ */
const WAVE_N = 66;
const WAVE = Array.from({ length: WAVE_N }, (_, i) => {
  const t = i / (WAVE_N - 1);
  const env = Math.sin(Math.PI * t) ** 1.4;
  const detail = 0.45 + 0.55 * Math.abs(Math.sin(i * 0.95 + 0.4) * Math.cos(i * 0.33 + 1.1));
  return 7 + env * 78 * detail;
});

const Mic = () => (
  <svg className="hero-mic" viewBox="0 0 450 116" fill="none">
    <defs>
      <linearGradient id="micMesh" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#8d96a1" />
        <stop offset="0.45" stopColor="#eef1f4" />
        <stop offset="1" stopColor="#6b7480" />
      </linearGradient>
      <linearGradient id="micBodyDark" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#1f252c" />
        <stop offset="0.5" stopColor="#4a525c" />
        <stop offset="1" stopColor="#1a1f25" />
      </linearGradient>
      <pattern id="meshPattern" width="3.4" height="3.4" patternUnits="userSpaceOnUse">
        <path d="M0 0H3.4M0 0V3.4" stroke="#2b323a" strokeWidth="0.6" opacity="0.55" />
      </pattern>
      <radialGradient id="sigGlow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#14b8a6" stopOpacity="0.32" />
        <stop offset="1" stopColor="#14b8a6" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="sigStroke" gradientUnits="userSpaceOnUse" x1="238" y1="0" x2="438" y2="0">
        <stop offset="0" stopColor="#2dd4bf" />
        <stop offset="0.55" stopColor="#22d3ee" />
        <stop offset="1" stopColor="#818cf8" />
      </linearGradient>
      <filter id="waveGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" />
      </filter>
    </defs>
    <ellipse cx="338" cy="58" rx="120" ry="54" fill="url(#sigGlow)" />
    <path d="M118 116 L146 78" stroke="#171b20" strokeWidth="7" strokeLinecap="round" />
    <path d="M146 78 L168 66" stroke="#2a3038" strokeWidth="5" strokeLinecap="round" />
    <g transform="translate(16 12) scale(0.86) rotate(26 176 64)">
      <rect x="161" y="62" width="30" height="48" rx="8" fill="url(#micBodyDark)" />
      <rect x="156" y="4" width="40" height="66" rx="20" fill="url(#micMesh)" />
      <rect x="156" y="4" width="40" height="66" rx="20" fill="url(#meshPattern)" />
      <rect x="156" y="62" width="40" height="6" rx="3" fill="#2a3038" />
    </g>
    <line x1="238" y1="58" x2="438" y2="58" stroke="#5eead4" strokeOpacity="0.25" strokeWidth="0.8" />
    <g fill="url(#sigStroke)" filter="url(#waveGlow)" opacity="0.7">
      {WAVE.map((h, i) => (
        <rect key={`g${i}`} x={238 + i * 3} y={58 - h / 2} width="2" height={h} rx="1" />
      ))}
    </g>
    <g fill="url(#sigStroke)">
      {WAVE.map((h, i) => (
        <rect key={i} className="hero-bar" style={{ "--i": i }} x={238 + i * 3} y={58 - h / 2} width="2" height={h} rx="1" />
      ))}
    </g>
  </svg>
);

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
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
const DAYS_WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri"];

const CHART_DATA = {
  finance: {
    areaLabel: "Revenue Trend",
    areaValues: [14.2, 15.8, 16.1, 17.4, 18.2, 19.6, 18.8, 20.4, 21.2, 22.8, 24.8],
    areaUnit: "₹ Cr",
    barLabel: "Quarterly Profit",
    barValues: [{ l: "Q1", v: 7.2 }, { l: "Q2", v: 8.4 }, { l: "Q3", v: 7.8 }, { l: "Q4", v: 9.6 }],
    barUnit: "₹ Cr",
    donutLabel: "Expense Breakdown",
    donutData: [{ label: "Operations", value: 42, color: "#2563eb" }, { label: "Marketing", value: 24, color: "#10b981" }, { label: "Payroll", value: 22, color: "#f59e0b" }, { label: "Others", value: 12, color: "#8b5cf6" }],
    weeklyLabel: "Daily Report Processing",
    weeklyValues: [12, 18, 15, 22, 9],
    metricCards: [{ label: "Reports Processed", value: "48", sub: "this month" }, { label: "Avg Processing", value: "2.4 min", sub: "per report" }, { label: "Insights Generated", value: "312", sub: "total" }],
    lineLabel: "Budget Variance Trend",
    lineValues: [3.8, 4.2, 3.6, 2.9, 3.4, 2.8, 3.1, 3.5, 2.6, 3.0, 3.2],
  },
  sales: {
    areaLabel: "Sales Revenue Trend",
    areaValues: [9.4, 10.2, 11.8, 12.6, 13.4, 14.2, 13.8, 15.6, 16.4, 17.2, 18.2],
    areaUnit: "₹ Cr",
    barLabel: "Regional Performance",
    barValues: [{ l: "North", v: 4.2 }, { l: "South", v: 6.8 }, { l: "East", v: 3.6 }, { l: "West", v: 3.6 }],
    barUnit: "₹ Cr",
    donutLabel: "Deal Pipeline",
    donutData: [{ label: "Won", value: 38, color: "#10b981" }, { label: "In Progress", value: 32, color: "#2563eb" }, { label: "Proposal", value: 18, color: "#f59e0b" }, { label: "Lost", value: 12, color: "#ef4444" }],
    weeklyLabel: "Daily Deals Closed",
    weeklyValues: [5, 8, 6, 12, 7],
    metricCards: [{ label: "Deals Closed", value: "38", sub: "this month" }, { label: "Avg Deal Size", value: "₹48L", sub: "per deal" }, { label: "Win Rate", value: "68%", sub: "conversion" }],
    lineLabel: "Conversion Rate Trend",
    lineValues: [18.2, 19.4, 20.8, 21.2, 22.6, 23.4, 22.8, 23.6, 24.2, 24.6, 24.8],
  },
  marketing: {
    areaLabel: "Campaign ROI Trend",
    areaValues: [180, 210, 240, 260, 280, 290, 310, 300, 320, 330, 340],
    areaUnit: "%",
    barLabel: "Channel Performance",
    barValues: [{ l: "Social", v: 42 }, { l: "Search", v: 28 }, { l: "Email", v: 18 }, { l: "Display", v: 12 }],
    barUnit: "%",
    donutLabel: "Marketing Spend",
    donutData: [{ label: "Digital", value: 48, color: "#2563eb" }, { label: "Events", value: 22, color: "#10b981" }, { label: "Content", value: 18, color: "#f59e0b" }, { label: "Print", value: 12, color: "#8b5cf6" }],
    weeklyLabel: "Daily Leads Generated",
    weeklyValues: [24, 32, 28, 36, 20],
    metricCards: [{ label: "Total Leads", value: "1,842", sub: "this month" }, { label: "Cost/Lead", value: "₹1,240", sub: "avg CAC" }, { label: "Conversions", value: "342", sub: "total" }],
    lineLabel: "Lead Quality Score",
    lineValues: [72, 74, 76, 78, 75, 79, 82, 80, 83, 84, 86],
  },
  operations: {
    areaLabel: "Efficiency Score Trend",
    areaValues: [78, 80, 82, 83, 85, 86, 87, 88, 89, 90, 91.3],
    areaUnit: "%",
    barLabel: "Team Productivity",
    barValues: [{ l: "Team A", v: 94 }, { l: "Team B", v: 88 }, { l: "Team C", v: 82 }, { l: "Team D", v: 76 }],
    barUnit: "%",
    donutLabel: "Resource Allocation",
    donutData: [{ label: "Production", value: 40, color: "#2563eb" }, { label: "Logistics", value: 25, color: "#10b981" }, { label: "QA", value: 20, color: "#f59e0b" }, { label: "Support", value: 15, color: "#8b5cf6" }],
    weeklyLabel: "Daily Task Completion",
    weeklyValues: [42, 56, 48, 62, 38],
    metricCards: [{ label: "Tasks Done", value: "246", sub: "this week" }, { label: "On-Time Rate", value: "94%", sub: "delivery" }, { label: "Defect Rate", value: "0.8%", sub: "quality" }],
    lineLabel: "Downtime Trend (hrs)",
    lineValues: [4.2, 3.8, 3.4, 3.6, 3.0, 2.8, 2.4, 2.6, 2.2, 2.0, 1.8],
  },
  ceo: {
    areaLabel: "Company Revenue Trend",
    areaValues: [32, 36, 38, 40, 42, 44, 46, 48, 49, 51, 52.4],
    areaUnit: "₹ Cr",
    barLabel: "Department Revenue",
    barValues: [{ l: "Finance", v: 24.8 }, { l: "Sales", v: 18.2 }, { l: "Marketing", v: 4.2 }, { l: "Ops", v: 5.2 }],
    barUnit: "₹ Cr",
    donutLabel: "Revenue by Segment",
    donutData: [{ label: "Enterprise", value: 45, color: "#2563eb" }, { label: "Mid-Market", value: 30, color: "#10b981" }, { label: "SMB", value: 15, color: "#f59e0b" }, { label: "Others", value: 10, color: "#8b5cf6" }],
    weeklyLabel: "Daily Report Volume",
    weeklyValues: [18, 24, 22, 28, 14],
    metricCards: [{ label: "Departments", value: "4", sub: "active" }, { label: "Growth", value: "12.8%", sub: "YoY" }, { label: "Risk Score", value: "2.4/10", sub: "low" }],
    lineLabel: "Profit Margin Trend",
    lineValues: [16.2, 16.8, 17.4, 17.2, 17.8, 18.0, 17.6, 18.2, 18.4, 18.6, 18.4],
  },
  admin: {
    areaLabel: "Platform Usage Trend",
    areaValues: [420, 480, 540, 580, 620, 680, 720, 760, 800, 830, 847],
    areaUnit: "reports",
    barLabel: "AI Queries by Day",
    barValues: [{ l: "Mon", v: 142 }, { l: "Tue", v: 186 }, { l: "Wed", v: 164 }, { l: "Thu", v: 198 }, { l: "Fri", v: 124 }],
    barUnit: "",
    donutLabel: "Storage Usage",
    donutData: [{ label: "Reports", value: 52, color: "#2563eb" }, { label: "Audio", value: 28, color: "#10b981" }, { label: "Embeddings", value: 14, color: "#f59e0b" }, { label: "Logs", value: 6, color: "#8b5cf6" }],
    weeklyLabel: "Daily Active Users",
    weeklyValues: [68, 82, 78, 94, 56],
    metricCards: [{ label: "Uptime", value: "99.9%", sub: "this month" }, { label: "Avg Latency", value: "142ms", sub: "API" }, { label: "Error Rate", value: "0.02%", sub: "requests" }],
    lineLabel: "User Growth Trend",
    lineValues: [62, 72, 78, 84, 92, 98, 104, 112, 118, 128, 142],
  },
};

/* ---- Area Chart (gradient-filled line chart) ---- */
const AreaChart = ({ values, labels, unit, color = "#2563eb", height = 180 }) => {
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
const BarChart = ({ data, unit, colorSet }) => {
  const w = 260, h = 170, pad = { t: 10, r: 10, b: 28, l: 38 };
  const cw = w - pad.l - pad.r, ch = h - pad.t - pad.b;
  const max = Math.max(...data.map((d) => d.v)) * 1.15;
  const barW = Math.min(36, cw / data.length * 0.6);
  const gap = cw / data.length;
  const colors = colorSet || ["#2563eb", "#10b981", "#f59e0b", "#8b5cf6", "#ef4444"];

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
const DonutChart = ({ data, size = 140 }) => {
  const r = 48, cx = size / 2, cy = size / 2, circumference = 2 * Math.PI * r;
  const total = data.reduce((s, d) => s + d.value, 0);
  let offset = 0;
  return (
    <div className="donut-wrap">
      <svg viewBox={`0 0 ${size} ${size}`} className="donut-svg">
        {data.map((d) => {
          const pct = d.value / total;
          const dash = circumference * pct;
          const gap = circumference - dash;
          const startOffset = circumference * offset;
          offset += pct;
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
const WeeklyBars = ({ values, labels }) => {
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

/* ---- Mini Line Chart ---- */
const MiniLine = ({ values, color = "#2563eb", w = 120, h = 32 }) => {
  const max = Math.max(...values) * 1.1;
  const min = Math.min(...values) * 0.9;
  const range = max - min || 1;
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * w},${(1 - (v - min) / range) * h}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mini-line" preserveAspectRatio="none">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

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
  const speedRef = useRef(speed);
  speedRef.current = speed;

  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => {
      setTime((t) => {
        const next = t + 0.2 * speedRef.current;
        if (next >= duration) { setPlaying(false); return 0; }
        return next;
      });
    }, 200);
    return () => clearInterval(id);
  }, [playing, duration]);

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
              <Icon name="x" size={16} />
            </button>
          )}
        </div>
      </div>
      <div className="np-row">
        <button className="np-btn" disabled={busy} aria-label={playing ? "Pause" : "Play"} onClick={() => { if (!busy) setPlaying((p) => !p); }}>
          <Icon name={playing ? "pause" : "play"} size={20} />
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
          <Icon name="download" size={16} />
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
  const [showHistory, setShowHistory] = useState(false);
  const msgsRef = useRef(null);
  const idRef = useRef(0);
  const responseIdx = useRef(0);
  const chatFileRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight;
  }, [msgs]);

  const getResponse = (text) => {
    const rk = roleKey || "finance";
    const pool = CHAT_AI_RESPONSES[rk] || CHAT_AI_RESPONSES.finance;
    const resp = pool[responseIdx.current % pool.length];
    responseIdx.current++;
    return resp;
  };

  const say = (text, isFile) => {
    setShowHistory(false);
    const id = ++idRef.current;
    setMsgs((m) => [...m, { id: `${id}u`, who: "u", text, file: isFile || false }, { id: `${id}a`, who: "a", pending: true }]);
    setTimeout(() => {
      const aiText = isFile
        ? `I've received "${text}". I'm analyzing this document now. You can ask me any questions about its contents — KPIs, trends, risks, or specific data points.`
        : getResponse(text);
      setMsgs((m) =>
        m.map((x) =>
          x.id === `${id}a`
            ? { ...x, pending: false, text: aiText, src: `${role.dept === "All" ? "All departments" : role.dept} reports` }
            : x
        )
      );
    }, 1200);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const v = draft.trim();
    if (!v) return;
    setDraft("");
    say(v);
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
      <div className="chat-page">
        <div className="chat-sidebar">
          <div style={{ padding: "16px 14px", borderBottom: "1px solid var(--line)" }}>
            <button className="btn-solid" style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }} onClick={() => { setMsgs([]); setShowHistory(false); }}>
              <Icon name="plus" size={16} /> New Chat
            </button>
          </div>
          <div style={{ padding: "12px 14px" }}>
            <h4 style={{ margin: "0 0 10px", fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted)" }}>Chat History</h4>
            {chatHistory.map((h, i) => (
              <button key={i} style={{ display: "block", width: "100%", textAlign: "left", padding: "10px 12px", borderRadius: 10, fontSize: 12.5, marginBottom: 4, background: "none", border: "none", color: "inherit", cursor: "pointer" }} onClick={() => say(h.q)}>
                <b style={{ display: "block", fontSize: 12 }}>{h.q}</b>
                <small style={{ color: "var(--muted)" }}>{h.when}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="chat-main">
          <div className="msgs" ref={msgsRef} style={{ flex: 1 }}>
            {msgs.length === 0 && (
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: 40 }}>
                <img src={robotImg} alt="Audio Intelligence" style={{ width: 160, filter: "drop-shadow(0 14px 18px rgba(30,79,158,0.22))" }} draggable="false" />
                <h2 style={{ margin: 0, fontSize: 22 }}>Audio Intelligence Copilot</h2>
                <p style={{ margin: 0, color: "var(--muted)", fontSize: 14 }}>Ask questions about your reports, insights, and data.</p>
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
              <button type="button" className="composer-icon" title="Attach document" onClick={() => chatFileRef.current?.click()}>
                <Icon name="clip" size={18} />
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
                onClick={listening ? sendVoice : toggleMic}>
                <Icon name={listening ? "send" : "mic"} size={18} />
              </button>
              <button className="chat-send-btn" type="submit" aria-label="Send"><Icon name="send" size={18} /></button>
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
        <button type="button" className="composer-icon" title="Attach document" onClick={() => chatFileRef.current?.click()}>
          <Icon name="clip" size={16} />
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
          onClick={listening ? sendVoice : toggleMic}>
          <Icon name={listening ? "send" : "mic"} size={16} />
        </button>
        {!listening && <button className="send" type="submit" aria-label="Send"><Icon name="send" size={16} /></button>}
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
        <button className="round-btn" aria-label="Close comparison" onClick={onClose}>
          <Icon name="x" size={16} />
        </button>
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
          <polyline points="60,80 120,65 180,55 240,50 300,42 360,38" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinejoin="round" />
          <polyline points="60,85 120,78 180,70 240,62 300,58 360,52" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinejoin="round" strokeDasharray="6 3" />
          <text x="40" y="115" fill="var(--muted)" fontSize="10">Q1</text>
          <text x="120" y="115" fill="var(--muted)" fontSize="10">Q2</text>
          <text x="200" y="115" fill="var(--muted)" fontSize="10">Q3</text>
          <text x="280" y="115" fill="var(--muted)" fontSize="10">Q4</text>
        </svg>
        <div style={{ display: "flex", gap: 20, justifyContent: "center", fontSize: 12 }}>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 12, height: 3, background: "#2563eb", borderRadius: 2 }} /> {a.name}</span>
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
const AvatarCropper = ({ src, onSave, onCancel }) => {
  const canvasRef = useRef(null);
  const imgRef = useRef(null);
  const stateRef = useRef({ dragging: false, startX: 0, startY: 0, offX: 0, offY: 0, zoom: 1 });
  const [loaded, setLoaded] = useState(false);
  const [zoom, setZoom] = useState(1);

  const SIZE = 280; // canvas display size
  const OUT = 512; // output resolution

  const draw = useCallback(() => {
    const ctx = canvasRef.current?.getContext("2d");
    const img = imgRef.current;
    if (!ctx || !img) return;
    const s = stateRef.current;
    ctx.clearRect(0, 0, SIZE, SIZE);

    // Fill background
    ctx.fillStyle = "#1a1a2e";
    ctx.fillRect(0, 0, SIZE, SIZE);

    // Calculate scale to fit the shorter side
    const aspect = img.naturalWidth / img.naturalHeight;
    let drawW, drawH;
    if (aspect > 1) {
      drawH = SIZE * s.zoom;
      drawW = drawH * aspect;
    } else {
      drawW = SIZE * s.zoom;
      drawH = drawW / aspect;
    }

    const x = (SIZE - drawW) / 2 + s.offX;
    const y = (SIZE - drawH) / 2 + s.offY;
    ctx.drawImage(img, x, y, drawW, drawH);

    // Circle mask overlay
    ctx.globalCompositeOperation = "destination-in";
    ctx.beginPath();
    ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
  }, []);

  useEffect(() => {
    if (loaded) draw();
  }, [loaded, zoom, draw]);

  const onMouseDown = (e) => {
    const s = stateRef.current;
    s.dragging = true;
    s.startX = e.clientX - s.offX;
    s.startY = e.clientY - s.offY;
  };

  const onMouseMove = (e) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    s.offX = e.clientX - s.startX;
    s.offY = e.clientY - s.startY;
    draw();
  };

  const onMouseUp = () => { stateRef.current.dragging = false; };

  const onTouchStart = (e) => {
    const t = e.touches[0];
    const s = stateRef.current;
    s.dragging = true;
    s.startX = t.clientX - s.offX;
    s.startY = t.clientY - s.offY;
  };
  const onTouchMove = (e) => {
    e.preventDefault();
    const t = e.touches[0];
    const s = stateRef.current;
    if (!s.dragging) return;
    s.offX = t.clientX - s.startX;
    s.offY = t.clientY - s.startY;
    draw();
  };
  const onTouchEnd = () => { stateRef.current.dragging = false; };

  const onZoom = (val) => {
    const z = parseFloat(val);
    setZoom(z);
    stateRef.current.zoom = z;
    draw();
  };

  const save = () => {
    // Render at high res
    const out = document.createElement("canvas");
    out.width = OUT;
    out.height = OUT;
    const ctx = out.getContext("2d");
    const img = imgRef.current;
    const s = stateRef.current;
    const scale = OUT / SIZE;

    ctx.fillStyle = "#1a1a2e";
    ctx.fillRect(0, 0, OUT, OUT);

    const aspect = img.naturalWidth / img.naturalHeight;
    let drawW, drawH;
    if (aspect > 1) {
      drawH = SIZE * s.zoom;
      drawW = drawH * aspect;
    } else {
      drawW = SIZE * s.zoom;
      drawH = drawW / aspect;
    }
    const x = (SIZE - drawW) / 2 + s.offX;
    const y = (SIZE - drawH) / 2 + s.offY;

    ctx.drawImage(img, x * scale, y * scale, drawW * scale, drawH * scale);
    ctx.globalCompositeOperation = "destination-in";
    ctx.beginPath();
    ctx.arc(OUT / 2, OUT / 2, OUT / 2, 0, Math.PI * 2);
    ctx.fill();

    onSave(out.toDataURL("image/png"));
  };

  return (
    <div className="modal-scrim" onClick={onCancel}>
      <div className="modal" style={{ maxWidth: 380, textAlign: "center" }} onClick={(e) => e.stopPropagation()}>
        <div className="panel-head" style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 16 }}>Position Your Photo</h2>
          <button className="round-btn" aria-label="Cancel" onClick={onCancel}><Icon name="x" size={16} /></button>
        </div>

        {/* Hidden image for loading */}
        <img ref={imgRef} src={src} alt="" style={{ display: "none" }}
          onLoad={() => { setLoaded(true); stateRef.current = { ...stateRef.current, offX: 0, offY: 0, zoom: 1 }; setZoom(1); }} />

        {/* Canvas */}
        <div style={{ display: "inline-block", borderRadius: "50%", overflow: "hidden", cursor: "grab", border: "3px solid var(--line)", boxShadow: "0 4px 20px rgba(0,0,0,0.12)" }}>
          <canvas ref={canvasRef} width={SIZE} height={SIZE}
            style={{ width: SIZE, height: SIZE, display: "block", touchAction: "none" }}
            onMouseDown={onMouseDown} onMouseMove={onMouseMove} onMouseUp={onMouseUp} onMouseLeave={onMouseUp}
            onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd} />
        </div>

        <p style={{ fontSize: 12, color: "var(--muted)", margin: "12px 0 4px" }}>Drag to reposition</p>

        {/* Zoom slider */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 20px" }}>
          <Icon name="minus" size={14} style={{ color: "var(--muted)" }} />
          <input type="range" min="0.5" max="3" step="0.05" value={zoom}
            onChange={(e) => onZoom(e.target.value)}
            style={{ flex: 1, accentColor: "var(--primary, #2563eb)" }} />
          <Icon name="plus" size={14} style={{ color: "var(--muted)" }} />
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 16 }}>
          <button className="act" style={{ width: "auto", padding: "8px 20px", fontSize: 13 }} onClick={onCancel}>Cancel</button>
          <button className="btn-solid" style={{ display: "inline-flex", alignItems: "center", gap: 6 }} onClick={save}>
            <Icon name="check" size={15} /> Save Photo
          </button>
        </div>
      </div>
    </div>
  );
};

/* ================================================================
   MAIN DASHBOARD COMPONENT
   ================================================================ */
export default function Dashboard({ initialRole, initialPage }) {
  /* ----- Core state ----- */
  const [roleKey, setRoleKey] = useState(initialRole || "finance");
  const [page, setPageRaw] = useState(initialPage || "dash");

  const roleRef = useRef(initialRole || "finance");
  roleRef.current = roleKey;

  // Sync page to URL hash so refresh preserves it
  const setPage = (p) => {
    setPageRaw(p);
    const r = roleRef.current;
    window.history.replaceState(null, "", `/${r}${p && p !== "dash" ? "/" + p : ""}`);
  };
  const [dark, setDarkRaw] = useState(() => localStorage.getItem("ai-dark") === "true");
  const setDark = (fn) => { setDarkRaw((prev) => { const v = typeof fn === "function" ? fn(prev) : fn; localStorage.setItem("ai-dark", v); return v; }); };
  const [lang, setLang] = useState("English");
  const [speed, setSpeed] = useState(1);
  const [notify, setNotify] = useState(true);
  const [read, setRead] = useState(false);
  const [collapsed, setCollapsedRaw] = useState(() => localStorage.getItem("ai-collapsed") === "true");
  const setCollapsed = (fn) => { setCollapsedRaw((prev) => { const v = typeof fn === "function" ? fn(prev) : fn; localStorage.setItem("ai-collapsed", v); return v; }); };
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [open, setOpen] = useState(null); // 'bell' | 'me'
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
    const close = () => setOpen(null);
    const key = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === "Escape") { setOpen(null); setSettingsOpen(false); }
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("click", close); document.removeEventListener("keydown", key); };
  }, []);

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

  const activities = TIMELINE.filter((t) => visible(t.dept)).slice(0, 4);
  const initials = role.name.split(" ").map((w) => w[0]).join("");

  /* ----- Role switching ----- */
  const switchRole = (k) => {
    setRoleKey(k);
    setPage("dash");
    setOpen(null);
    setAudioReport(null);
    setUploadFile(null);
    setUploadStep(-1);
    setUploadProgress(0);
    setUploadDone(false);
    setCompareSelected([]);
    setComparing(false);
    toast(`Viewing as ${ROLES[k].title} - ${ROLES[k].dept === "All" || ROLES[k].dept === "System" ? "all departments" : `${ROLES[k].dept} data only`}`);
  };

  /* ----- Page navigation ----- */
  const navigate = (id) => {
    if (id === "_sep") return;
    if (id === "logout") { window.__navigate("/"); return; }
    if (id === "settings") { setPage("settings"); setNavOpen(false); return; }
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
    if (page === "dash") {
      const cd = CHART_DATA[roleKey] || CHART_DATA.finance;
      return (
        <>
          {/* Hero */}
          <section className="hero">
            <div className="hero-text">
              <h1>Welcome back, {role.name}</h1>
              <p>Turn your reports into powerful audio insights with Audio Intelligence.</p>
            </div>
            <Mic />
          </section>

          {/* KPI Cards */}
          <div className="stats">
            {(KPI_DATA[roleKey] || []).map((kpi) => (
              <StatCard key={kpi.label} {...kpi} />
            ))}
          </div>

          {/* ---- Row 2: Area Chart + Bar Chart ---- */}
          <div className="dash-grid-2">
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-blue sm"><Icon name="trend" size={16} /></span>{cd.areaLabel}</h2>
                <span className="chart-unit">{cd.areaUnit}</span>
              </div>
              <AreaChart values={cd.areaValues} labels={MONTHS.slice(0, cd.areaValues.length)} unit={cd.areaUnit} />
            </section>

            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-green sm"><Icon name="barChart" size={16} /></span>{cd.barLabel}</h2>
                <span className="chart-unit">{cd.barUnit}</span>
              </div>
              <BarChart data={cd.barValues} unit={cd.barUnit} />
            </section>
          </div>

          {/* ---- Row 3: Donut + Weekly Bars + Metric Cards ---- */}
          <div className="dash-grid-3">
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-purple sm"><Icon name="chart" size={16} /></span>{cd.donutLabel}</h2>
              </div>
              <DonutChart data={cd.donutData} />
            </section>

            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-amber sm"><Icon name="activity" size={16} /></span>{cd.weeklyLabel}</h2>
              </div>
              <WeeklyBars values={cd.weeklyValues} />
            </section>

            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-indigo sm"><Icon name="bulb" size={16} /></span>Quick Metrics</h2>
              </div>
              <div className="metric-stack">
                {cd.metricCards.map((mc) => (
                  <div key={mc.label} className="metric-row">
                    <div>
                      <div className="metric-val">{mc.value}</div>
                      <div className="metric-label">{mc.label}</div>
                    </div>
                    <span className="metric-sub">{mc.sub}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* ---- Row 4: Line Chart + AI Insights ---- */}
          <div className="dash-grid-2">
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-blue sm"><Icon name="activity" size={16} /></span>{cd.lineLabel}</h2>
              </div>
              <AreaChart values={cd.lineValues} labels={MONTHS.slice(0, cd.lineValues.length)} unit="" color="#10b981" height={150} />
            </section>

            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-green sm"><Icon name="bulb" size={16} /></span>AI Insights</h2>
              </div>
              <div className="insights-mini">
                {(INSIGHTS_DATA[role.dept] || INSIGHTS_DATA.Finance || []).slice(0, 3).map((ins) => (
                  <div key={ins.title} className="insight-mini-row">
                    <div className="insight-mini-dot" />
                    <div>
                      <b>{ins.title}</b>
                      <p>{ins.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* ---- Admin extras ---- */}
          {roleKey === "admin" && (
            <div className="dash-grid-2">
              <section className="card panel">
                <div className="panel-head">
                  <h2><span className="chip chip-green sm"><Icon name="activity" size={16} /></span>Agent Status</h2>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 10 }}>
                  {AGENTS.map((ag) => (
                    <div key={ag.name} className="card" style={{ padding: 12, border: `1px solid ${ag.status === "Online" ? "#10b981" : ag.status === "Processing" ? "#2563eb" : "var(--line)"}` }}>
                      <span className={`status ${ag.status === "Online" ? "processed" : ag.status === "Processing" ? "analyzing" : "queued"}`}><i />{ag.status}</span>
                      <b style={{ display: "block", fontSize: 12, marginTop: 8 }}>{ag.name}</b>
                      <div style={{ fontSize: 10.5, color: "var(--muted)", marginTop: 4, display: "flex", justifyContent: "space-between" }}>
                        <span>{ag.uptime}</span><span>{ag.queries.toLocaleString()} q</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="card panel">
                <div className="panel-head">
                  <h2><span className="chip chip-indigo sm"><Icon name="activity" size={16} /></span>System Health</h2>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))", gap: 10 }}>
                  {[
                    { label: "CPU", value: "34%", color: "#10b981" },
                    { label: "Memory", value: "62%", color: "#2563eb" },
                    { label: "Storage", value: "42.8 GB", color: "#f59e0b" },
                    { label: "Latency", value: "142ms", color: "#8b5cf6" },
                    { label: "Error Rate", value: "0.02%", color: "#10b981" },
                  ].map((h) => (
                    <div key={h.label} style={{ textAlign: "center", padding: 10, background: "var(--bg, #f4f6f9)", borderRadius: 10 }}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: h.color }}>{h.value}</div>
                      <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{h.label}</div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* ---- CEO extras ---- */}
          {roleKey === "ceo" && (
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-purple sm"><Icon name="bulb" size={16} /></span>Strategic Recommendations</h2>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
                {CEO_RECOMMENDATIONS.map((r) => (
                  <div key={r.title} className="insight" style={{ "--c": r.priority === "High" ? "#ef4444" : "#f59e0b" }}>
                    <span className="tag"><Icon name="alert" size={14} />{r.priority} Priority</span>
                    <h3>{r.title}</h3>
                    <p style={{ fontSize: 12.5, color: "var(--muted)", margin: "4px 0 0" }}>{r.impact}</p>
                    <span style={{ fontSize: 11, color: "var(--muted)" }}>{r.dept}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ---- Recent Reports ---- */}
          <section className="card panel">
            <div className="panel-head">
              <h2><span className="chip chip-blue sm"><Icon name="file" size={16} /></span>Recent Reports</h2>
              <button className="link" onClick={() => navigate("reports")}>View all <Icon name="arrowRight" size={13} /></button>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr><th>Report Name</th><th>Department</th><th>Upload Date</th><th>Status</th><th>Insights</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {filteredReports.slice(0, 5).map((r) => (
                    <tr key={r.name + r.date}>
                      <td><div className="file-cell"><span className="chip chip-blue sm"><Icon name="file" size={14} /></span>{r.name}</div></td>
                      <td>{r.dept}</td>
                      <td>{r.date}</td>
                      <td><span className={`status ${STATUS_MAP[r.status].cls}`}><i />{STATUS_MAP[r.status].label}</span></td>
                      <td className="strong">{r.insights > 0 ? `${r.insights} insights` : r.status === 2 ? "Analyzing..." : "Pending"}</td>
                      <td>
                        <div className="actions">
                          <button className="act" title="View" onClick={() => toast("Opening report view")}><Icon name="eye" size={14} /></button>
                          <button className="act" title="Listen" disabled={r.status !== 1} onClick={() => { setAudioReport(r); navigate("audio"); }}><Icon name="headphones" size={14} /></button>
                          <button className="act" title="Download" onClick={() => toast("Downloading (demo)")}><Icon name="download" size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredReports.length === 0 && (<tr><td colSpan={6} className="empty">No reports available.</td></tr>)}
                </tbody>
              </table>
            </div>
          </section>
        </>
      );
    }

    /* ---- UPLOAD ---- */
    if (page === "upload") {
      return (
        <>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 20px" }}>Upload Reports</h1>

          <div
            onDrop={onDrop}
            onDragOver={onDragOver}
            onClick={() => fileRef.current?.click()}
            style={{
              border: "1.5px dashed #d6d3d1",
              borderRadius: 16,
              padding: "56px 24px",
              textAlign: "center",
              cursor: "pointer",
              background: "#fff",
            }}
          >
            <div style={{ color: "#a8a29e", marginBottom: 16, display: "flex", justifyContent: "center" }}>
              <Icon name="cloud" size={44} stroke={1.5} />
            </div>
            <p style={{ margin: "0 0 4px", fontSize: 16, fontWeight: 600, color: "#1c1917" }}>
              Drag & drop your files here
            </p>
            <p style={{ margin: "0 0 20px", color: "#a8a29e", fontSize: 13 }}>
              or click to browse — PDF, Excel, CSV, PPTX, DOCX
            </p>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              padding: "9px 24px", borderRadius: 8,
              border: "1px solid #e7e5e4", background: "#fafaf9",
              fontSize: 13, fontWeight: 500, color: "#57534e",
            }} onClick={(e) => { e.stopPropagation(); fileRef.current?.click(); }}>
              <Icon name="upload" size={15} /> Browse Files
            </span>
          </div>

          {uploadFile && (
            <section className="card panel" style={{ marginTop: 16 }}>
              <div className="panel-head">
                <h2>
                  <span className={`chip ${uploadDone ? "chip-green" : "chip-blue"} sm`}><Icon name={uploadDone ? "check" : "processor"} size={16} /></span>
                  {uploadDone ? "Completed" : "Processing"}: {uploadFile.name}
                </h2>
              </div>
              <ProcessingTracker step={uploadStep} progress={uploadProgress} />

              {/* Success actions after processing completes */}
              {uploadDone && (
                <div style={{ marginTop: 20, padding: "20px 0 8px", borderTop: "1px solid var(--line)", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#10b981" }}>
                    <Icon name="check" size={20} stroke={3} />
                    <span style={{ fontSize: 15, fontWeight: 600 }}>Report processed successfully!</span>
                  </div>
                  <p style={{ fontSize: 13, color: "var(--muted)", margin: 0, textAlign: "center" }}>
                    Your document is ready. You can now ask questions, listen to audio summaries, or view insights.
                  </p>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
                    <button className="btn-solid" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
                      onClick={() => { setChatOpen(true); toast("Ask questions about " + uploadFile.name); }}>
                      <Icon name="chat" size={16} /> Ask Questions
                    </button>
                    <button className="btn-solid" style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "var(--success, #10b981)" }}
                      onClick={() => { setAudioReport({ name: uploadFile.name, dept: role.dept, dur: 120, status: 1, insights: 12 }); navigate("audio"); }}>
                      <Icon name="headphones" size={16} /> Listen to Audio
                    </button>
                    <button className="act" style={{ width: "auto", padding: "8px 16px", fontSize: 13, display: "inline-flex", alignItems: "center", gap: 6 }}
                      onClick={() => navigate("reports")}>
                      <Icon name="eye" size={15} /> View Reports
                    </button>
                  </div>
                </div>
              )}
            </section>
          )}
        </>
      );
    }

    /* ---- REPORTS (all role variants) ---- */
    if (page === "reports" || page === "admin-reports" || page.startsWith("ceo-")) {
      let pageTitle = "Reports";
      let deptFilter = null;
      if (roleKey === "finance" || page === "ceo-finance") { pageTitle = "Financial Reports"; deptFilter = "Finance"; }
      else if (roleKey === "sales" || page === "ceo-sales") { pageTitle = "Sales Reports"; deptFilter = "Sales"; }
      else if (roleKey === "marketing" || page === "ceo-marketing") { pageTitle = "Marketing Reports"; deptFilter = "Marketing"; }
      else if (roleKey === "operations" || page === "ceo-operations") { pageTitle = "Operations Reports"; deptFilter = "Operations"; }

      const deptReports = deptFilter
        ? reports.filter((r) => r.dept === deptFilter && (!q || r.name.toLowerCase().includes(q)))
        : filteredReports;

      const deptInsights = deptFilter ? INSIGHTS_DATA[deptFilter] || [] : [];

      return (
        <>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{pageTitle}</h1>
            <div className="search" style={{ maxWidth: 280 }}>
              <Icon name="search" size={16} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search reports..."
                aria-label="Search reports"
              />
            </div>
          </div>

          {/* Department insights (for CEO sub-pages or department managers) */}
          {deptInsights.length > 0 && (
            <div className="insights-grid" style={{ marginBottom: 16 }}>
              {deptInsights.map((ins) => (
                <div key={ins.title} className="insight" style={{ "--c": "#2563eb" }}>
                  <span className="tag"><Icon name="bulb" size={14} /> AI insight</span>
                  <h3>{ins.title}</h3>
                  <p style={{ fontSize: 12.5, color: "var(--muted)", margin: "4px 0 0", lineHeight: 1.5 }}>{ins.text}</p>
                </div>
              ))}
            </div>
          )}

          <section className="card panel">
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Report Name</th>
                    <th>Department</th>
                    <th>Upload Date</th>
                    <th>Status</th>
                    <th>Insights</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {deptReports.map((r) => (
                    <tr key={r.name + r.date}>
                      <td>
                        <div className="file-cell">
                          <span className="chip chip-blue sm"><Icon name="file" size={15} /></span>
                          {r.name}
                        </div>
                      </td>
                      <td>{r.dept}</td>
                      <td>{r.date}</td>
                      <td>
                        <span className={`status ${STATUS_MAP[r.status].cls}`}>
                          <i />{STATUS_MAP[r.status].label}
                        </span>
                      </td>
                      <td className="strong">{r.insights > 0 ? `${r.insights} insights` : r.status === 2 ? "Analyzing..." : "Pending"}</td>
                      <td>
                        <div className="actions">
                          <button className="act" title="View Insights" onClick={() => toast("Opening insights view")}><Icon name="eye" size={15} /></button>
                          <button className="act" title="Play Audio" disabled={r.status !== 1} onClick={() => { setAudioReport(r); navigate("audio"); }}>
                            <Icon name="headphones" size={15} />
                          </button>
                          <button className="act" title="Compare" disabled={r.status !== 1} onClick={() => { toggleCompareSelect(r); navigate("comparison"); }}>
                            <Icon name="columns" size={15} />
                          </button>
                          <button className="act" title="Download" onClick={() => toast("Downloading (demo)")}><Icon name="download" size={15} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {deptReports.length === 0 && (
                    <tr><td colSpan={6} className="empty">{q ? "No reports match your search." : "No reports available."}</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </>
      );
    }

    /* ---- COMPARISON ---- */
    if (page === "comparison") {
      const compReports = filteredReports.filter((r) => r.status === 1);
      return (
        <>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 16px" }}>Report Comparison</h1>

          {!comparing && (
            <section className="card panel">
              <div className="panel-head">
                <h2>Select Reports to Compare</h2>
                <button
                  className="btn-solid"
                  disabled={compareSelected.length < 2}
                  onClick={() => setComparing(true)}
                  style={{ opacity: compareSelected.length < 2 ? 0.5 : 1 }}
                >
                  Compare Selected ({compareSelected.length}/2)
                </button>
              </div>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th style={{ width: 40 }}>Select</th>
                      <th>Report Name</th>
                      <th>Department</th>
                      <th>Date</th>
                      <th>Insights</th>
                    </tr>
                  </thead>
                  <tbody>
                    {compReports.map((r) => {
                      const sel = compareSelected.some((x) => x.name === r.name);
                      return (
                        <tr key={r.name} style={{ background: sel ? "rgba(37,99,235,0.06)" : undefined, cursor: "pointer" }} onClick={() => toggleCompareSelect(r)}>
                          <td>
                            <div style={{
                              width: 20, height: 20, borderRadius: 6,
                              border: sel ? "2px solid #2563eb" : "2px solid var(--line)",
                              background: sel ? "#2563eb" : "transparent",
                              display: "grid", placeItems: "center", color: "#fff"
                            }}>
                              {sel && <Icon name="check" size={12} stroke={3} />}
                            </div>
                          </td>
                          <td>
                            <div className="file-cell">
                              <span className="chip chip-blue sm"><Icon name="file" size={15} /></span>
                              {r.name}
                            </div>
                          </td>
                          <td>{r.dept}</td>
                          <td>{r.date}</td>
                          <td className="strong">{r.insights} insights</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {comparing && compareSelected.length >= 2 && (
            <ComparisonView reports={compareSelected} onClose={() => { setComparing(false); setCompareSelected([]); }} />
          )}
        </>
      );
    }

    /* ---- AUDIO SUMMARIES ---- */
    if (page === "audio") {
      const audioReports = filteredReports.filter((r) => r.status === 1);
      return (
        <>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 16px" }}>Audio Summaries</h1>

          {audioReport && (
            <AudioPlayer
              report={audioReport}
              lang={lang}
              speed={speed}
              onClose={() => setAudioReport(null)}
              onLangChange={(l) => { setLang(l); toast(`Audio language switched to ${l}`); }}
            />
          )}

          {audioReport && (
            <section className="card panel" style={{ marginTop: 16 }}>
              <div className="panel-head">
                <h2>
                  <span className="chip chip-indigo sm"><Icon name="file" size={16} /></span>
                  Transcript
                </h2>
              </div>
              <div style={{ padding: "12px 0", fontSize: 13, color: "var(--muted)", lineHeight: 1.8 }}>
                <p>This is an AI-generated audio summary of <b>{audioReport.name}</b>. The report covers key
                financial metrics, performance indicators, and strategic recommendations for the {audioReport.dept} department.</p>
                <p>Key highlights include revenue trends, profitability analysis, operational efficiency metrics,
                and risk assessment. The full transcript is available in {lang} and can be exported for review.</p>
                <p>For detailed analysis, please refer to the original report or use the AI Chatbot for specific queries.</p>
              </div>
            </section>
          )}

          <section className="card panel" style={{ marginTop: audioReport ? 16 : 0 }}>
            <div className="panel-head">
              <h2>Available Audio Summaries</h2>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Report Name</th>
                    <th>Department</th>
                    <th>Duration</th>
                    <th>Insights</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {audioReports.map((r) => (
                    <tr key={r.name} style={{ background: audioReport?.name === r.name ? "rgba(37,99,235,0.06)" : undefined }}>
                      <td>
                        <div className="file-cell">
                          <span className="chip chip-green sm"><Icon name="headphones" size={15} /></span>
                          {r.name}
                        </div>
                      </td>
                      <td>{r.dept}</td>
                      <td>{fmtTime(r.dur)}</td>
                      <td className="strong">{r.insights} insights</td>
                      <td>
                        <div className="actions">
                          <button className="act" title="Play" onClick={() => setAudioReport(r)}>
                            <Icon name="play" size={13} />
                          </button>
                          <button className="act" title="Download" onClick={() => toast("Downloading audio (demo)")}>
                            <Icon name="download" size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      );
    }

    /* ---- AI CHATBOT (full page) ---- */
    if (page === "chat") {
      return (
        <ChatPanel role={role} roleKey={roleKey} fullPage={true} />
      );
    }

    /* ---- ADMIN: USERS ---- */
    if (page === "admin-users") {
      return (
        <>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>User Management</h1>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <div className="search" style={{ maxWidth: 240 }}>
                <Icon name="search" size={15} />
                <input placeholder="Search users..." aria-label="Search users" />
              </div>
              <button className="btn-solid" style={{ display: "inline-flex", alignItems: "center", gap: 6 }} onClick={() => toast("Add user form — connect to Cognito AdminCreateUser")}>
                <Icon name="plus" size={15} /> Add User
              </button>
            </div>
          </div>
          <section className="card panel">
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Role</th>
                    <th>Department</th>
                    <th>Status</th>
                    <th>Reports</th>
                    <th>AI Queries</th>
                    <th>Last Login</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {ADMIN_USERS.map((u) => (
                    <tr key={u.email}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div className="avatar" style={{ width: 32, height: 32, fontSize: 11 }}>{u.name.split(" ").map((w) => w[0]).join("")}</div>
                          <div>
                            <b style={{ display: "block", fontSize: 13 }}>{u.name}</b>
                            <span style={{ fontSize: 11, color: "var(--muted)" }}>{u.email}</span>
                          </div>
                        </div>
                      </td>
                      <td><span style={{ fontSize: 12 }}>{u.role}</span></td>
                      <td>{u.dept}</td>
                      <td>
                        <span className={`status ${u.status === "Active" ? "processed" : "queued"}`}>
                          <i />{u.status}
                        </span>
                      </td>
                      <td className="strong">{u.reports}</td>
                      <td className="strong">{u.queries}</td>
                      <td style={{ color: "var(--muted)", fontSize: 12 }}>{u.lastLogin}</td>
                      <td>
                        <div className="actions">
                          <button className="act" title="Edit user" onClick={() => toast("Edit user — connect to Cognito AdminUpdateUserAttributes")}><Icon name="settings" size={14} /></button>
                          <button className="act" title={u.status === "Active" ? "Disable user" : "Enable user"} onClick={() => toast(`${u.status === "Active" ? "Disable" : "Enable"} user — connect to Cognito`)}>
                            <Icon name={u.status === "Active" ? "minus" : "check"} size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 4px 0", borderTop: "1px solid var(--line)", marginTop: 8 }}>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>Showing {ADMIN_USERS.length} of {ADMIN_USERS.length} users</span>
              <div style={{ display: "flex", gap: 4 }}>
                <button className="act" style={{ fontSize: 12, width: "auto", padding: "4px 12px" }} disabled>Previous</button>
                <button className="act" style={{ fontSize: 12, width: "auto", padding: "4px 12px", background: "var(--primary, #2563eb)", color: "#fff", borderColor: "transparent" }}>1</button>
                <button className="act" style={{ fontSize: 12, width: "auto", padding: "4px 12px" }} disabled>Next</button>
              </div>
            </div>
          </section>
        </>
      );
    }

    /* ---- ADMIN: ROLES ---- */
    if (page === "admin-roles") {
      return (
        <>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 16px" }}>Role Management</h1>

          {/* Role cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14, marginBottom: 20 }}>
            {ADMIN_ROLE_DEFS.map((r) => (
              <div key={r.name} className="card" style={{ padding: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <span className="chip chip-indigo"><Icon name="shield" size={18} /></span>
                  <div style={{ flex: 1 }}>
                    <b style={{ fontSize: 15 }}>{r.name}</b>
                    <div style={{ fontSize: 11, color: "var(--muted)" }}>{r.users} user{r.users !== 1 ? "s" : ""}</div>
                  </div>
                  <button className="act" title="Edit role" onClick={() => toast("Edit role — Cognito group management")}><Icon name="settings" size={14} /></button>
                </div>
                <p style={{ fontSize: 13, color: "var(--muted)", margin: 0, lineHeight: 1.5 }}>{r.desc}</p>
              </div>
            ))}
          </div>

          {/* Permissions matrix */}
          <section className="card panel">
            <div className="panel-head">
              <h2><span className="chip chip-indigo sm"><Icon name="shield" size={16} /></span>Permissions Matrix</h2>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Role</th>
                    {Object.values(PERM_LABELS).map((p) => <th key={p} style={{ textAlign: "center", fontSize: 10 }}>{p}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {ADMIN_ROLE_DEFS.map((r) => (
                    <tr key={r.name}>
                      <td><b>{r.name}</b></td>
                      {Object.keys(PERM_LABELS).map((k) => (
                        <td key={k} style={{ textAlign: "center" }}>
                          {r.perms[k] ? (
                            <span style={{ color: "#10b981" }}><Icon name="check" size={16} stroke={3} /></span>
                          ) : (
                            <span style={{ color: "var(--line)" }}><Icon name="minus" size={16} /></span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      );
    }

    /* ---- ADMIN: AGENT MONITORING ---- */
    if (page === "admin-agents") {
      return (
        <>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>Agent Monitoring</h1>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--muted)" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981", animation: "pulse-dot 1.5s ease-in-out infinite" }} />
              Auto-refresh: 30s
            </div>
          </div>

          {/* Pipeline flow diagram */}
          <section className="card panel" style={{ marginBottom: 20 }}>
            <div className="panel-head">
              <h2><span className="chip chip-blue sm"><Icon name="activity" size={16} /></span>Strands Agent Pipeline</h2>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0, padding: "20px 8px", overflowX: "auto" }}>
              {["S3 Upload", "Supervisor Agent", "Preprocessing Agent", "KPI Agent", "Audio Agent", "S3 Output"].map((step, i) => {
                const isSvc = i === 0 || i === 5;
                const ag = !isSvc && AGENTS[i - 1];
                const statusColor = isSvc ? "#2563eb" : ag?.status === "Online" ? "#10b981" : ag?.status === "Processing" ? "#2563eb" : "#f59e0b";
                return (
                  <React.Fragment key={step}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, minWidth: 90 }}>
                      <div style={{
                        width: 48, height: 48, borderRadius: 12, display: "grid", placeItems: "center",
                        background: isSvc ? "var(--bg, #f4f6f9)" : `${statusColor}12`,
                        border: `2px solid ${statusColor}`,
                        color: statusColor,
                      }}>
                        <Icon name={isSvc ? "cloud" : (ag?.icon || "activity")} size={20} />
                      </div>
                      <span style={{ fontSize: 10, fontWeight: 600, textAlign: "center", lineHeight: 1.3, maxWidth: 90 }}>{step}</span>
                      {!isSvc && <span className={`status ${ag?.status === "Online" ? "processed" : ag?.status === "Processing" ? "analyzing" : "queued"}`} style={{ fontSize: 9, padding: "2px 8px" }}><i />{ag?.status}</span>}
                    </div>
                    {i < 5 && (
                      <div style={{ flex: "0 0 32px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
                        <Icon name="chevronRight" size={18} className="" style={{ color: "var(--muted)" }} />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </section>

          {/* Agent detail cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14 }}>
            {AGENTS.map((ag) => {
              const statusColor = ag.status === "Online" ? "#10b981" : ag.status === "Processing" ? "#2563eb" : ag.status === "Idle" ? "#f59e0b" : "#ef4444";
              return (
                <div key={ag.name} className="card" style={{ padding: 20, borderTop: `3px solid ${statusColor}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span className="chip" style={{ background: `${statusColor}18`, color: statusColor }}><Icon name={ag.icon} size={18} /></span>
                      <div>
                        <h3 style={{ fontSize: 15, margin: 0 }}>{ag.name}</h3>
                        <span style={{ fontSize: 11, color: "var(--muted)" }}>{ag.model}</span>
                      </div>
                    </div>
                    <span className={`status ${ag.status === "Online" ? "processed" : ag.status === "Processing" ? "analyzing" : "queued"}`}>
                      <i />{ag.status}
                    </span>
                  </div>
                  <p style={{ fontSize: 12.5, color: "var(--muted)", margin: "0 0 14px", lineHeight: 1.5 }}>{ag.desc}</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, paddingTop: 14, borderTop: "1px solid var(--line)" }}>
                    <div>
                      <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 2 }}>Uptime</div>
                      <b style={{ fontSize: 14 }}>{ag.uptime}</b>
                    </div>
                    <div>
                      <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 2 }}>Queries</div>
                      <b style={{ fontSize: 14 }}>{ag.queries.toLocaleString()}</b>
                    </div>
                    <div>
                      <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 2 }}>Error Rate</div>
                      <b style={{ fontSize: 14, color: parseFloat(ag.errorRate) > 0.1 ? "#f59e0b" : "#10b981" }}>{ag.errorRate}</b>
                    </div>
                    <div>
                      <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 2 }}>Last Active</div>
                      <b style={{ fontSize: 14 }}>{ag.lastActive}</b>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      );
    }

    /* ---- ADMIN: SYSTEM LOGS ---- */
    if (page === "admin-logs") {
      return (
        <>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>System Logs</h1>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--muted)" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981", animation: "pulse-dot 1.5s ease-in-out infinite" }} />
              Live tail active
            </div>
          </div>

          {/* Filter bar */}
          <section className="card" style={{ padding: "12px 16px", marginBottom: 16, display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)" }}>Filters:</span>
            <Dropdown variant="box" label="Level" value="All Levels" options={["All Levels", "INFO", "WARN", "ERROR"]} onChange={(v) => toast(`Filter: ${v}`)} />
            <Dropdown variant="box" label="Source" value="All Sources" options={["All Sources", "Supervisor Agent", "Preprocessing Agent", "KPI Agent", "Audio Agent", "Q&A Agent", "Lambda", "Cognito", "S3", "DynamoDB", "API Gateway", "CloudWatch"]} onChange={(v) => toast(`Filter: ${v}`)} />
            <div style={{ flex: 1 }} />
            <button className="act" style={{ width: "auto", padding: "6px 14px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 6 }} onClick={() => toast("Logs refreshed")}>
              <Icon name="refresh" size={14} /> Refresh
            </button>
          </section>

          <section className="card panel">
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th style={{ width: 90 }}>Time</th>
                    <th style={{ width: 70 }}>Level</th>
                    <th style={{ width: 140 }}>Source</th>
                    <th>Message</th>
                  </tr>
                </thead>
                <tbody>
                  {SYSTEM_LOGS.map((log, i) => (
                    <tr key={i}>
                      <td style={{ fontFamily: "monospace", fontSize: 11.5, color: "var(--muted)" }}>{log.time}</td>
                      <td>
                        <span className={`status ${log.level === "INFO" ? "processed" : log.level === "WARN" ? "queued" : ""}`}
                          style={log.level === "ERROR" ? { background: "#fee2e2", color: "#dc2626" } : undefined}>
                          <i style={log.level === "ERROR" ? { background: "#dc2626" } : undefined} />
                          {log.level}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <span style={{
                            width: 6, height: 6, borderRadius: "50%", flexShrink: 0,
                            background: log.source.includes("Agent") || log.source === "Titan Embedding" ? "#2563eb" : log.source === "Cognito" ? "#8b5cf6" : log.source === "S3" || log.source === "DynamoDB" ? "#f59e0b" : "#6b7280"
                          }} />
                          <b style={{ fontSize: 12 }}>{log.source}</b>
                        </div>
                      </td>
                      <td style={{ whiteSpace: "normal", maxWidth: 460, fontSize: 12.5, lineHeight: 1.5 }}>{log.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ padding: "12px 4px 0", borderTop: "1px solid var(--line)", marginTop: 8, fontSize: 12, color: "var(--muted)", display: "flex", justifyContent: "space-between" }}>
              <span>Showing {SYSTEM_LOGS.length} entries — connected to CloudWatch Logs</span>
              <button className="link" onClick={() => toast("Load more logs")}>Load more <Icon name="arrowDown" size={12} /></button>
            </div>
          </section>
        </>
      );
    }

    /* ---- ADMIN: ANALYTICS ---- */
    if (page === "admin-analytics") {
      const timeRange = "30d";
      return (
        <>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>Analytics</h1>
            <div className="seg" role="group" aria-label="Time range">
              {["7d", "30d", "90d"].map((t) => (
                <button key={t} className={t === timeRange ? "on" : ""} onClick={() => toast(`Time range: ${t}`)}>{t}</button>
              ))}
            </div>
          </div>

          {/* KPI cards */}
          <div className="stats">
            {(KPI_DATA.admin || []).map((kpi) => (
              <StatCard key={kpi.label} {...kpi} />
            ))}
          </div>

          {/* Charts row */}
          <div className="dash-grid-2" style={{ marginTop: 20 }}>
            {/* Usage trend */}
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-blue sm"><Icon name="trend" size={16} /></span>Usage Trend</h2>
              </div>
              <AreaChart values={[420, 480, 540, 580, 620, 680, 720, 760, 800, 830, 847]} labels={MONTHS} unit="reports" />
            </section>

            {/* Agent performance bar chart */}
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-green sm"><Icon name="barChart" size={16} /></span>Agent Queries</h2>
              </div>
              <BarChart data={AGENTS.map((a) => ({ l: a.name.split(" ")[0], v: a.queries }))} unit="" />
            </section>
          </div>

          <div className="dash-grid-3" style={{ marginTop: 20 }}>
            {/* Department adoption donut */}
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-purple sm"><Icon name="chart" size={16} /></span>Dept Adoption</h2>
              </div>
              <DonutChart data={[
                { label: "Finance", value: 92, color: "#2563eb" },
                { label: "Sales", value: 88, color: "#10b981" },
                { label: "Marketing", value: 76, color: "#f59e0b" },
                { label: "Operations", value: 72, color: "#8b5cf6" },
              ]} />
            </section>

            {/* AWS resource usage */}
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-amber sm"><Icon name="cloud" size={16} /></span>AWS Resources</h2>
              </div>
              <div className="metric-stack">
                {[
                  { label: "Lambda Invocations", value: "12,840", sub: "this month" },
                  { label: "S3 Storage", value: "42.8 GB", sub: "total" },
                  { label: "DynamoDB Reads", value: "284K", sub: "this month" },
                  { label: "Bedrock Tokens", value: "1.2M", sub: "consumed" },
                ].map((m) => (
                  <div key={m.label} className="metric-row">
                    <div>
                      <div className="metric-val">{m.value}</div>
                      <div className="metric-label">{m.label}</div>
                    </div>
                    <span className="metric-sub">{m.sub}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Department breakdown */}
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-indigo sm"><Icon name="building" size={16} /></span>By Department</h2>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {[
                  { dept: "Finance", reports: 48, audio: 42, queries: 820, pct: 92, color: "#2563eb" },
                  { dept: "Sales", reports: 36, audio: 31, queries: 740, pct: 88, color: "#10b981" },
                  { dept: "Marketing", reports: 28, audio: 24, queries: 580, pct: 76, color: "#f59e0b" },
                  { dept: "Operations", reports: 29, audio: 22, queries: 490, pct: 72, color: "#8b5cf6" },
                ].map((d) => (
                  <div key={d.dept} style={{ padding: "10px 4px", borderBottom: "1px solid var(--line)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <b style={{ fontSize: 13 }}>{d.dept}</b>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>{d.pct}%</span>
                    </div>
                    <div style={{ height: 6, borderRadius: 6, background: "var(--line)" }}>
                      <div style={{ height: "100%", borderRadius: 6, background: d.color, width: `${d.pct}%`, transition: "width 0.6s ease" }} />
                    </div>
                    <div style={{ display: "flex", gap: 16, marginTop: 6, fontSize: 11, color: "var(--muted)" }}>
                      <span>{d.reports} reports</span>
                      <span>{d.audio} audio</span>
                      <span>{d.queries} queries</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </>
      );
    }

    /* ---- CEO: ORGANIZATION INSIGHTS ---- */
    if (page === "org-insights") {
      return (
        <>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 16px" }}>Organization Insights</h1>

          <section className="card panel">
            <div className="panel-head">
              <h2>
                <span className="chip chip-blue sm"><Icon name="building" size={16} /></span>
                Cross-Department Performance
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
              {CEO_DEPT_REVENUE.map((d) => (
                <div key={d.dept} style={{ padding: 16, background: "var(--bg, #f4f6f9)", borderRadius: 12 }}>
                  <b style={{ fontSize: 14 }}>{d.dept}</b>
                  <div style={{ fontSize: 22, fontWeight: 700, margin: "8px 0 4px" }}>{"\u20B9"}{d.revenue} Cr</div>
                  <div style={{ display: "flex", gap: 12, fontSize: 12 }}>
                    <span style={{ color: "var(--muted)" }}>Profit: {"\u20B9"}{d.profit} Cr</span>
                    <span style={{ color: "#16a34a", fontWeight: 600 }}>+{d.growth}%</span>
                  </div>
                  {/* Mini bar */}
                  <div style={{ marginTop: 10, height: 6, borderRadius: 6, background: "var(--line)" }}>
                    <div style={{ height: "100%", borderRadius: 6, background: "#2563eb", width: `${(d.revenue / 25) * 100}%`, transition: "width 0.6s" }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="card panel" style={{ marginTop: 16 }}>
            <div className="panel-head">
              <h2>
                <span className="chip chip-purple sm"><Icon name="bulb" size={16} /></span>
                Strategic Recommendations
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
              {CEO_RECOMMENDATIONS.map((r) => (
                <div key={r.title} className="insight" style={{ "--c": r.priority === "High" ? "#ef4444" : "#f59e0b" }}>
                  <span className="tag"><Icon name="alert" size={14} /> {r.priority} Priority</span>
                  <h3>{r.title}</h3>
                  <p style={{ fontSize: 12.5, color: "var(--muted)", margin: "4px 0 0" }}>{r.impact}</p>
                  <span style={{ fontSize: 11, color: "var(--muted)" }}>{r.dept}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="card panel" style={{ marginTop: 16 }}>
            <div className="panel-head">
              <h2>Company Summary</h2>
            </div>
            <div style={{ padding: "8px 0", fontSize: 13, lineHeight: 1.8, color: "var(--muted)" }}>
              <p>Audio Intelligence is processing <b>156 reports</b> across all departments with a combined revenue of <b>{"\u20B9"}52.4 Cr</b>.
              The company growth rate stands at <b>12.8%</b>, with all departments performing above baseline targets.
              Key risk areas have been identified in vendor concentration (Operations) and Q4 budget overruns (Marketing).
              The overall risk score is <b>Low (2.4/10)</b>.</p>
              <p>Employee engagement with the AI platform is at <b>89%</b>, with Finance leading adoption. Audio summaries
              have saved an estimated <b>340 hours</b> of manual report reading time this quarter.</p>
            </div>
          </section>
        </>
      );
    }

    /* ---- SETTINGS (full page) ---- */
    if (page === "settings") {
      return (
        <>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 20px" }}>Settings</h1>

          <div className="dash-grid-2">
            {/* Appearance */}
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-blue sm"><Icon name="moon" size={16} /></span>Appearance</h2>
              </div>
              <div className="set-row">
                <div><b>Dark mode</b><small>Easier on the eyes at night</small></div>
                <button className={`switch ${dark ? "on" : ""}`} role="switch" aria-checked={dark} aria-label="Dark mode" onClick={() => setDark((d) => !d)}><i /></button>
              </div>
              <div className="set-row">
                <div><b>Compact sidebar</b><small>Show icons only</small></div>
                <button className={`switch ${collapsed ? "on" : ""}`} role="switch" aria-checked={collapsed} aria-label="Compact sidebar" onClick={() => setCollapsed((c) => !c)}><i /></button>
              </div>
            </section>

            {/* Account */}
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-indigo sm"><Icon name="users" size={16} /></span>Account</h2>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 4px", borderBottom: "1px solid var(--line)" }}>
                <div className="avatar avatar-upload" style={{ width: 52, height: 52, fontSize: 18, cursor: "pointer" }} onClick={() => profileFileRef.current?.click()}>
                  {profileImg ? <img src={profileImg} alt={role.name} /> : initials}
                  <div className="avatar-overlay"><Icon name="upload" size={14} /></div>
                </div>
                <div>
                  <b style={{ fontSize: 15, display: "block" }}>{role.name}</b>
                  <span style={{ fontSize: 13, color: "var(--muted)" }}>{role.title} &middot; {role.dept}</span>
                </div>
              </div>
              <div className="set-row">
                <div><b>Email</b><small>{role.name.split(" ")[0].toLowerCase()}@insightcast.ai</small></div>
                <button className="act" style={{ width: "auto", padding: "6px 14px", fontSize: 12 }} onClick={() => toast("Edit email — connect to Cognito")}>Edit</button>
              </div>
              <div className="set-row">
                <div><b>Password</b><small>Last changed 30 days ago</small></div>
                <button className="act" style={{ width: "auto", padding: "6px 14px", fontSize: 12 }} onClick={() => toast("Change password — connect to Cognito")}>Change</button>
              </div>
            </section>
          </div>

          <div className="dash-grid-2" style={{ marginTop: 20 }}>
            {/* Notifications */}
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-green sm"><Icon name="bell" size={16} /></span>Notifications</h2>
              </div>
              <div className="set-row">
                <div><b>Email notifications</b><small>Receive alerts when reports are processed</small></div>
                <button className={`switch ${notify ? "on" : ""}`} role="switch" aria-checked={notify} aria-label="Email notifications" onClick={() => setNotify((n) => !n)}><i /></button>
              </div>
              <div className="set-row">
                <div><b>Audio ready alerts</b><small>Notify when audio summaries are generated</small></div>
                <button className="switch on" role="switch" aria-checked="true"><i /></button>
              </div>
              <div className="set-row">
                <div><b>Weekly digest</b><small>Summary of insights delivered every Monday</small></div>
                <button className="switch" role="switch" aria-checked="false"><i /></button>
              </div>
            </section>

            {/* Data & Privacy */}
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-amber sm"><Icon name="shield" size={16} /></span>Data &amp; Privacy</h2>
              </div>
              <div className="set-row">
                <div><b>Data retention</b><small>How long processed reports are stored</small></div>
                <span style={{ fontSize: 13, fontWeight: 600, color: "var(--muted)" }}>90 days</span>
              </div>
              <div className="set-row">
                <div><b>Export my data</b><small>Download all your reports and insights</small></div>
                <button className="act" style={{ width: "auto", padding: "6px 14px", fontSize: 12 }} onClick={() => toast("Exporting data (demo)")}>Export</button>
              </div>
              <div className="set-row">
                <div><b>Delete account</b><small>Permanently remove your account and data</small></div>
                <button className="act" style={{ width: "auto", padding: "6px 14px", fontSize: 12, color: "#ef4444", borderColor: "#fecaca" }} onClick={() => toast("Delete account — connect to Cognito")}>Delete</button>
              </div>
            </section>
          </div>

          {/* Connected Services */}
          <section className="card panel" style={{ marginTop: 20 }}>
            <div className="panel-head">
              <h2><span className="chip chip-purple sm"><Icon name="link" size={16} /></span>Connected Services</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
              {[
                { name: "Amazon S3", desc: "Document & audio storage", status: "Connected", color: "#10b981" },
                { name: "Amazon Cognito", desc: "User authentication", status: "Connected", color: "#10b981" },
                { name: "Amazon Bedrock", desc: "AI model inference", status: "Connected", color: "#10b981" },
                { name: "Amazon Polly", desc: "Text-to-speech", status: "Connected", color: "#10b981" },
              ].map((svc) => (
                <div key={svc.name} style={{ padding: 16, background: "var(--bg, #f4f6f9)", borderRadius: 12, display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: svc.color, flexShrink: 0 }} />
                  <div>
                    <b style={{ fontSize: 13, display: "block" }}>{svc.name}</b>
                    <span style={{ fontSize: 11, color: "var(--muted)" }}>{svc.desc}</span>
                  </div>
                  <span style={{ marginLeft: "auto", fontSize: 11, color: svc.color, fontWeight: 600 }}>{svc.status}</span>
                </div>
              ))}
            </div>
          </section>
        </>
      );
    }

    /* ---- PROFILE ---- */
    if (page === "profile") {
      return (
        <>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 20px" }}>My Profile</h1>
          <div className="dash-grid-2">
            {/* Profile card */}
            <section className="card panel" style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "40px 24px" }}>
              <div className="avatar avatar-upload" style={{ width: 96, height: 96, fontSize: 32, marginBottom: 16, cursor: "pointer" }}
                onClick={() => profileFileRef.current?.click()}>
                {profileImg ? (
                  <img src={profileImg} alt={role.name} />
                ) : (
                  initials
                )}
                <div className="avatar-overlay"><Icon name="upload" size={20} /></div>
              </div>
              <h2 style={{ margin: "0 0 4px", fontSize: 20 }}>{role.name}</h2>
              <p style={{ margin: 0, color: "var(--muted)", fontSize: 14 }}>{role.title}</p>
              <span className="status processed" style={{ marginTop: 12 }}><i />Active</span>
            </section>

            {/* Profile details */}
            <section className="card panel">
              <div className="panel-head">
                <h2><span className="chip chip-blue sm"><Icon name="users" size={16} /></span>Profile Details</h2>
              </div>
              <div style={{ display: "grid", gap: 0 }}>
                {[
                  { label: "Full Name", value: role.name },
                  { label: "Role", value: role.title },
                  { label: "Department", value: role.dept === "All" ? "All Departments" : role.dept === "System" ? "System Administration" : role.dept },
                  { label: "Email", value: `${role.name.split(" ")[0].toLowerCase()}@insightcast.ai` },
                  { label: "Status", value: "Active" },
                  { label: "Member Since", value: "March 2026" },
                ].map((item) => (
                  <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 4px", borderBottom: "1px solid var(--line)" }}>
                    <span style={{ fontSize: 13, color: "var(--muted)" }}>{item.label}</span>
                    <b style={{ fontSize: 13 }}>{item.value}</b>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Activity summary */}
          <section className="card panel" style={{ marginTop: 20 }}>
            <div className="panel-head">
              <h2><span className="chip chip-green sm"><Icon name="activity" size={16} /></span>Activity Summary</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14 }}>
              {[
                { label: "Reports Uploaded", value: role.dept === "All" ? "156" : role.dept === "System" ? "—" : "48", icon: "file", color: "#2563eb" },
                { label: "Audio Listened", value: role.dept === "System" ? "—" : "32", icon: "headphones", color: "#10b981" },
                { label: "AI Queries", value: role.dept === "System" ? "42" : "312", icon: "chat", color: "#8b5cf6" },
                { label: "Comparisons Made", value: role.dept === "System" ? "—" : "8", icon: "columns", color: "#f59e0b" },
              ].map((s) => (
                <div key={s.label} style={{ textAlign: "center", padding: 16, background: "var(--bg, #f4f6f9)", borderRadius: 12 }}>
                  <Icon name={s.icon} size={22} style={{ color: s.color, marginBottom: 8 }} />
                  <div style={{ fontSize: 24, fontWeight: 700 }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </section>
        </>
      );
    }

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
    <div className="app" data-theme={dark ? "dark" : "light"}>
      <input ref={fileRef} type="file" hidden accept=".pdf,.xlsx,.xls,.csv,.pptx,.docx" onChange={onFileInput} />
      {navOpen && <div className="scrim" onClick={() => setNavOpen(false)} />}

      {/* ---- SIDEBAR ---- */}
      <aside className={`sidebar ${navOpen ? "open" : ""} ${collapsed ? "collapsed" : ""}`}>
        <div className="brand">
          <img src={cloudthatLogo} alt="Audio Intelligence" style={{ width: 38, height: 38, objectFit: "contain" }} />
          <span className="brand-name">Audio Intelligence</span>
          <button
            className="collapse-btn"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setCollapsed((c) => !c)}
          >
            <Icon name={collapsed ? "chevronRight" : "chevronLeft"} size={16} />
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
                  <Icon name={n.icon} size={19} />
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
                <Icon name={n.icon} size={19} />
                <span>{n.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="sidebar-spacer" />
      </aside>

      {/* ---- MAIN AREA ---- */}
      <div className="main">
        {/* ---- TOP BAR ---- */}
        <header className="topbar">
          <button className="icon-btn menu-btn" aria-label="Menu" onClick={() => setNavOpen(true)}>
            <Icon name="menu" size={18} />
          </button>

          <label className="search">
            <Icon name="search" size={18} />
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search reports, insights, audio..."
              aria-label="Search"
            />
            <kbd>Ctrl K</kbd>
          </label>

          <div className="topbar-right">
            <button className="icon-btn" aria-label="Toggle dark mode" onClick={() => setDark((d) => !d)}>
              <Icon name={dark ? "sun" : "moon"} size={18} />
            </button>

            {/* Profile */}
            <div className="rel" onClick={(e) => e.stopPropagation()}>
              <input ref={profileFileRef} type="file" hidden accept="image/*" onChange={onProfileFile} />
              <div className="profile" role="button" tabIndex={0}
                onClick={() => setOpen(open === "me" ? null : "me")}
                onKeyDown={(e) => e.key === "Enter" && setOpen(open === "me" ? null : "me")}>
                <div className="avatar" style={{ cursor: "pointer" }}>
                  {profileImg ? (
                    <img src={profileImg} alt={role.name} />
                  ) : (
                    initials
                  )}
                </div>
                <div className="who">
                  <strong>{role.name}</strong>
                  <small>{role.title}</small>
                </div>
                <Icon name="chevronDown" size={14} />
              </div>
              {open === "me" && (
                <div className="pop" style={{ width: 220, right: 0 }}>
                  <div style={{ padding: "12px 14px", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 10 }}>
                    <div className="avatar" style={{ width: 40, height: 40, fontSize: 14 }}>
                      {profileImg ? (
                        <img src={profileImg} alt={role.name} />
                      ) : (
                        initials
                      )}
                    </div>
                    <div>
                      <b style={{ fontSize: 13, display: "block" }}>{role.name}</b>
                      <small style={{ color: "var(--muted)", fontSize: 11 }}>{role.title}</small>
                    </div>
                  </div>
                  <div style={{ padding: 6 }}>
                    <button style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 10px", borderRadius: 8, fontSize: 13, fontWeight: 500, textAlign: "left" }}
                      onClick={() => { setOpen(null); navigate("profile"); }}>
                      <Icon name="users" size={16} /> My Profile
                    </button>
                    <button style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 10px", borderRadius: 8, fontSize: 13, fontWeight: 500, textAlign: "left", color: "#ef4444" }}
                      onClick={() => { setOpen(null); window.__navigate("/"); }}>
                      <Icon name="logout" size={16} /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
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
              <button className="chatbot-panel-btn" title="Open full chat" onClick={() => { setChatOpen(false); navigate("chat"); }}>
                <Icon name="arrowRight" size={16} />
              </button>
              <button className="chatbot-panel-btn" title="Close" onClick={() => setChatOpen(false)}>
                <Icon name="x" size={16} />
              </button>
            </div>
            <ChatPanel role={role} roleKey={roleKey} />
          </div>
          <button className="chatbot-fab" aria-label="Open AI Assistant" onClick={() => setChatOpen((o) => !o)}>
            <img src={robotImg} alt="AI Assistant" draggable="false" />
          </button>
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
