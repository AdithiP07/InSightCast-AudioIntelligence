/* ================================================================
   ROLE / PROFILE DATA
   ================================================================ */
export const ROLES = {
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
export const NAV_CONFIG = {
  finance: [
    { id: "dash", label: "Dashboard", icon: "home" },
    { id: "upload", label: "Upload Reports", icon: "upload" },
    { id: "reports", label: "Financial Reports", icon: "file" },
    { id: "comparison", label: "Report Comparison", icon: "columns" },
    { id: "audio", label: "Audio Summaries", icon: "headphones" },
    { id: "chat", label: "AI Chatbot", icon: "chat" },
  ],
  sales: [
    { id: "dash", label: "Dashboard", icon: "home" },
    { id: "upload", label: "Upload Reports", icon: "upload" },
    { id: "reports", label: "Sales Reports", icon: "file" },
    { id: "comparison", label: "Report Comparison", icon: "columns" },
    { id: "audio", label: "Audio Summaries", icon: "headphones" },
    { id: "chat", label: "AI Chatbot", icon: "chat" },
  ],
  marketing: [
    { id: "dash", label: "Dashboard", icon: "home" },
    { id: "upload", label: "Upload Reports", icon: "upload" },
    { id: "reports", label: "Marketing Reports", icon: "file" },
    { id: "comparison", label: "Report Comparison", icon: "columns" },
    { id: "audio", label: "Audio Summaries", icon: "headphones" },
    { id: "chat", label: "AI Chatbot", icon: "chat" },
  ],
  operations: [
    { id: "dash", label: "Dashboard", icon: "home" },
    { id: "upload", label: "Upload Reports", icon: "upload" },
    { id: "reports", label: "Operations Reports", icon: "file" },
    { id: "comparison", label: "Report Comparison", icon: "columns" },
    { id: "audio", label: "Audio Summaries", icon: "headphones" },
    { id: "chat", label: "AI Chatbot", icon: "chat" },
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
  ],
  admin: [
    { id: "dash", label: "Dashboard", icon: "home" },
    { id: "admin-users", label: "Users", icon: "users" },
    { id: "admin-roles", label: "Roles", icon: "shield" },
    { id: "admin-reports", label: "Reports", icon: "file" },
    { id: "admin-agents", label: "Agent Monitoring", icon: "activity" },
    { id: "admin-logs", label: "System Logs", icon: "terminal" },
    { id: "admin-analytics", label: "Analytics", icon: "barChart" },
  ],
};

/* ================================================================
   KPI DATA per role
   ================================================================ */
export const KPI_DATA = {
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

export const DEPARTMENT_FEATURES = {
  finance: {
    title: "Finance workspace",
    cards: [
      { title: "Financial Reports", description: "Review revenue, costs, cash flow, and budgets.", icon: "file", page: "reports" },
      { title: "Period Comparison", description: "Compare financial performance across reporting periods.", icon: "columns", page: "comparison" },
      { title: "Audio Briefings", description: "Listen to concise summaries of your financial reports.", icon: "headphones", page: "audio" },
    ],
  },
  marketing: {
    title: "Marketing workspace",
    cards: [
      { title: "Campaign Reports", description: "Review campaign ROI, spend, and lead performance.", icon: "file", page: "reports" },
      { title: "Campaign Comparison", description: "Compare campaign results and identify performance shifts.", icon: "columns", page: "comparison" },
      { title: "Marketing AI Chat", description: "Ask questions about campaign and customer metrics.", icon: "chat", page: "chat" },
    ],
  },
  sales: {
    title: "Sales workspace",
    cards: [
      { title: "Sales Reports", description: "Review revenue, conversion, and regional performance.", icon: "file", page: "reports" },
      { title: "Pipeline Comparison", description: "Compare sales performance across periods and regions.", icon: "columns", page: "comparison" },
      { title: "Sales AI Chat", description: "Ask questions about deals, pipeline, and sales trends.", icon: "chat", page: "chat" },
    ],
  },
  operations: {
    title: "Operations workspace",
    cards: [
      { title: "Operations Reports", description: "Review productivity, completion, and resource utilization.", icon: "file", page: "reports" },
      { title: "Efficiency Comparison", description: "Compare operating metrics across reporting periods.", icon: "columns", page: "comparison" },
      { title: "Audio Briefings", description: "Listen to summaries of operational performance and risks.", icon: "headphones", page: "audio" },
    ],
  },
  ceo: {
    title: "Executive workspace",
    cards: [
      { title: "Organization Insights", description: "Review performance and risks across all departments.", icon: "building", page: "org-insights" },
      { title: "Department Comparison", description: "Compare business performance across departments.", icon: "columns", page: "comparison" },
      { title: "Executive Briefings", description: "Listen to concise, company-wide report summaries.", icon: "headphones", page: "audio" },
    ],
  },
};

/* ================================================================
   REPORTS DATA
   ================================================================ */
export const REPORTS = [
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

export const STATUS_MAP = {
  1: { cls: "processed", label: "Processed" },
  2: { cls: "analyzing", label: "Analyzing" },
  3: { cls: "queued", label: "Queued" },
};

/* ================================================================
   INSIGHTS per department
   ================================================================ */
export const INSIGHTS_DATA = {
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
   ADMIN DATA
   ================================================================ */
export const AGENTS = [
  { name: "Supervisor Agent", model: "Nova Lite Pro v2", status: "Online", desc: "Orchestrates all Strands agent workflows", uptime: "99.8%", queries: 2841, errorRate: "0.02%", lastActive: "Just now", icon: "activity" },
  { name: "Preprocessing Agent", model: "Nova Lite", status: "Processing", desc: "Document parsing, text & table extraction", uptime: "99.2%", queries: 847, errorRate: "0.14%", lastActive: "12s ago", icon: "search" },
  { name: "KPI & Calculation Agent", model: "Nova Lite", status: "Online", desc: "KPI extraction, metric calculation & analysis", uptime: "99.5%", queries: 1256, errorRate: "0.08%", lastActive: "2 min ago", icon: "trend" },
  { name: "Audio & Summary Agent", model: "Nova Lite", status: "Idle", desc: "Generates audio summaries via Amazon Polly + Translate", uptime: "98.9%", queries: 634, errorRate: "0.21%", lastActive: "8 min ago", icon: "headphones" },
  { name: "Q&A / RAG Agent", model: "Titan Text v2", status: "Online", desc: "Embedding generation & retrieval-augmented Q&A", uptime: "99.7%", queries: 2841, errorRate: "0.05%", lastActive: "30s ago", icon: "chat" },
];

export const ADMIN_USERS = [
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

export const ADMIN_ROLE_DEFS = [
  { name: "CEO", users: 1, desc: "Complete access to all departments and reports", perms: { dashboard: true, upload: true, reports: true, comparison: true, audio: true, chat: true, admin: false } },
  { name: "Finance Manager", users: 12, desc: "Access to financial reports and insights", perms: { dashboard: true, upload: true, reports: true, comparison: true, audio: true, chat: true, admin: false } },
  { name: "Sales Manager", users: 18, desc: "Access to sales reports and pipelines", perms: { dashboard: true, upload: true, reports: true, comparison: true, audio: true, chat: true, admin: false } },
  { name: "Marketing Manager", users: 14, desc: "Access to marketing campaigns and analytics", perms: { dashboard: true, upload: true, reports: true, comparison: true, audio: true, chat: true, admin: false } },
  { name: "Operations Manager", users: 10, desc: "Access to operations and supply chain data", perms: { dashboard: true, upload: true, reports: true, comparison: true, audio: true, chat: true, admin: false } },
  { name: "System Admin", users: 3, desc: "Full system access including user & agent management", perms: { dashboard: true, upload: true, reports: true, comparison: true, audio: true, chat: true, admin: true } },
];

export const PERM_LABELS = { dashboard: "Dashboard", upload: "Upload Reports", reports: "View Reports", comparison: "Report Comparison", audio: "Audio Summaries", chat: "AI Chatbot", admin: "Admin Panel" };

export const SYSTEM_LOGS = [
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
export const CEO_DEPT_REVENUE = [
  { dept: "Finance", revenue: 24.8, profit: 4.6, growth: 8.2 },
  { dept: "Sales", revenue: 18.2, profit: 3.1, growth: 12.6 },
  { dept: "Marketing", revenue: 5.2, profit: 1.2, growth: 15.3 },
  { dept: "Operations", revenue: 4.2, profit: 0.7, growth: 9.8 },
];

export const CEO_RECOMMENDATIONS = [
  { title: "Expand South India Sales", priority: "High", impact: "Potential 18% revenue increase", dept: "Sales" },
  { title: "Optimize Marketing Channels", priority: "Medium", impact: "Expected 25% cost reduction", dept: "Marketing" },
  { title: "Diversify Vendor Base", priority: "High", impact: "Reduce concentration risk by 40%", dept: "Operations" },
  { title: "Review Q4 Budget Allocation", priority: "Medium", impact: "Align spend with growth areas", dept: "Finance" },
];

export const LANGS = ["English", "Hindi", "Kannada", "Telugu"];

/* speech-like audio envelope for the player (deterministic, 120 thin bars) */
export const EQ_COUNT = 120;
export const EQ_BARS = Array.from({ length: EQ_COUNT }, (_, i) => {
  const r = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
  const phrase = 0.55 + 0.45 * Math.sin(i * 0.21) * Math.cos(i * 0.067 + 1.3);
  return Math.round(5 + 27 * Math.abs(phrase) * (0.35 + 0.65 * r));
});

/* ================================================================
   HELPERS
   ================================================================ */
export const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s) % 60).padStart(2, "0")}`;
export const todayLabel = () =>
  new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

/* ================================================================
   SPARKLINE SVG
   ================================================================ */
export const SPARK_PTS = {
  blue: [28, 26, 24, 25, 20, 18, 12, 14, 6],
  green: [28, 24, 26, 20, 22, 14, 16, 8, 6],
  indigo: [28, 27, 22, 24, 18, 20, 12, 14, 7],
  purple: [28, 26, 27, 20, 22, 15, 17, 9, 5],
  amber: [25, 23, 26, 18, 20, 15, 12, 10, 8],
};

