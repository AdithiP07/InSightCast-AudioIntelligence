import { useState } from "react";
import AuthLayout, { Card, Field } from "./AuthLayout";
 
const COGNITO_REGION = import.meta.env.VITE_COGNITO_REGION || "";
const COGNITO_CLIENT_ID = import.meta.env.VITE_COGNITO_CLIENT_ID || "";
const SESSION_KEY = "insightcast_cognito_session";
const hasCognito = Boolean(COGNITO_REGION && COGNITO_CLIENT_ID && !COGNITO_CLIENT_ID.includes("your_"));
 
async function cognitoCall(action, payload) {
  const res = await fetch(`https://cognito-idp.${COGNITO_REGION}.amazonaws.com/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-amz-json-1.1",
      "X-Amz-Target": `AWSCognitoIdentityProviderService.${action}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || data.Message || "Authentication failed.");
  return data;
}
 
/* ---- Terms & Conditions Modal ---- */
function TermsModal({ type, onAccept, onClose }) {
  const isTerms = type === "terms";
  return (
<div style={{
      position: "fixed", inset: 0, zIndex: 9999, display: "grid", placeItems: "center",
      background: "rgba(0,0,0,0.5)", padding: 16,
    }} onClick={onClose}>
<div style={{
        width: "min(600px, 95vw)", maxHeight: "80vh", display: "flex", flexDirection: "column",
        background: "#fff", borderRadius: 20, boxShadow: "0 24px 60px rgba(0,0,0,0.2)", overflow: "hidden",
      }} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
<div style={{
          padding: "20px 24px", borderBottom: "1px solid #e5e7eb",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
<h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#0a2540" }}>
            {isTerms ? "Terms & Conditions" : "Privacy Policy"}
</h2>
<button onClick={onClose} style={{
            width: 32, height: 32, borderRadius: 8, border: "1px solid #e5e7eb",
            background: "#fff", display: "grid", placeItems: "center", cursor: "pointer",
            fontSize: 18, color: "#6b7280",
          }}>&times;</button>
</div>
 
        {/* Content */}
<div style={{
          flex: 1, overflow: "auto", padding: "20px 24px",
          fontSize: 13.5, lineHeight: 1.75, color: "#374151",
        }}>
          {isTerms ? (
<>
<p><strong>Last Updated:</strong> November 2026</p>
<h3 style={{ fontSize: 15, fontWeight: 600, margin: "16px 0 8px", color: "#0a2540" }}>1. Acceptance of Terms</h3>
<p>By accessing or using InsightCast-AI ("Service"), you agree to be bound by these Terms & Conditions. If you do not agree, do not use the Service.</p>
<h3 style={{ fontSize: 15, fontWeight: 600, margin: "16px 0 8px", color: "#0a2540" }}>2. Description of Service</h3>
<p>InsightCast-AI is an AI-powered business report analysis platform that generates KPIs, insights, audio summaries, and provides a RAG-powered chatbot for report interaction. The Service is provided by CloudThat Technologies Private Limited.</p>
<h3 style={{ fontSize: 15, fontWeight: 600, margin: "16px 0 8px", color: "#0a2540" }}>3. User Accounts</h3>
<p>You must provide accurate and complete information when creating an account. You are responsible for maintaining the confidentiality of your credentials. Each account is for a single user and may not be shared.</p>
<h3 style={{ fontSize: 15, fontWeight: 600, margin: "16px 0 8px", color: "#0a2540" }}>4. Data Usage & Processing</h3>
<p>Documents you upload are processed using Amazon Bedrock, AWS Lambda, and other AWS services. Your data is encrypted at rest (AES-256) and in transit (TLS 1.3). We do not sell or share your data with third parties.</p>
<h3 style={{ fontSize: 15, fontWeight: 600, margin: "16px 0 8px", color: "#0a2540" }}>5. Acceptable Use</h3>
<p>You may not use the Service to process illegal content, attempt to reverse-engineer the AI models, or exceed usage limits defined in your plan. We reserve the right to suspend accounts that violate these terms.</p>
<h3 style={{ fontSize: 15, fontWeight: 600, margin: "16px 0 8px", color: "#0a2540" }}>6. Intellectual Property</h3>
<p>You retain ownership of all documents you upload. AI-generated insights, audio summaries, and analysis outputs are licensed to you for your business use. The platform, its design, and underlying technology remain the property of CloudThat Technologies.</p>
<h3 style={{ fontSize: 15, fontWeight: 600, margin: "16px 0 8px", color: "#0a2540" }}>7. Limitation of Liability</h3>
<p>The Service is provided "as is." CloudThat shall not be liable for any indirect, incidental, or consequential damages arising from your use of the platform. AI-generated insights are for informational purposes and should not be the sole basis for business decisions.</p>
<h3 style={{ fontSize: 15, fontWeight: 600, margin: "16px 0 8px", color: "#0a2540" }}>8. Termination</h3>
<p>Either party may terminate the account at any time. Upon termination, your data will be retained for 30 days and then permanently deleted unless otherwise required by law.</p>
</>
          ) : (
<>
<p><strong>Last Updated:</strong> November 2026</p>
<h3 style={{ fontSize: 15, fontWeight: 600, margin: "16px 0 8px", color: "#0a2540" }}>1. Information We Collect</h3>
<p>We collect your name, email, role, and company information during registration. When you use the Service, we process the documents you upload and store metadata about your usage patterns.</p>
<h3 style={{ fontSize: 15, fontWeight: 600, margin: "16px 0 8px", color: "#0a2540" }}>2. How We Use Your Data</h3>
<p>Your data is used to provide the Service — generating KPIs, insights, audio summaries, and powering the AI chatbot. We also use aggregated, anonymized data to improve our AI models and platform performance.</p>
<h3 style={{ fontSize: 15, fontWeight: 600, margin: "16px 0 8px", color: "#0a2540" }}>3. Data Storage & Security</h3>
<p>All data is stored on Amazon Web Services (AWS) infrastructure in the ap-south-1 (Mumbai) region. Documents are encrypted using AWS KMS with AES-256 encryption. Access is controlled through Amazon Cognito and IAM policies.</p>
<h3 style={{ fontSize: 15, fontWeight: 600, margin: "16px 0 8px", color: "#0a2540" }}>4. Data Sharing</h3>
<p>We do not sell, rent, or share your personal data or uploaded documents with third parties. Data is processed by AWS services (Bedrock, Lambda, Polly, Translate) under our AWS account as part of providing the Service.</p>
<h3 style={{ fontSize: 15, fontWeight: 600, margin: "16px 0 8px", color: "#0a2540" }}>5. Data Retention</h3>
<p>Uploaded documents and generated outputs are retained for 90 days by default. You can request deletion at any time through Settings. Account data is deleted within 30 days of account termination.</p>
<h3 style={{ fontSize: 15, fontWeight: 600, margin: "16px 0 8px", color: "#0a2540" }}>6. Your Rights</h3>
<p>You have the right to access, export, correct, or delete your personal data at any time. You can exercise these rights through the Settings page or by contacting support@cloudthat.com.</p>
<h3 style={{ fontSize: 15, fontWeight: 600, margin: "16px 0 8px", color: "#0a2540" }}>7. Compliance</h3>
<p>We comply with applicable data protection regulations including GDPR (where applicable), SOC 2 Type II, and ISO 27001 standards. Regular audits are conducted to ensure ongoing compliance.</p>
</>
          )}
</div>
 
        {/* Footer */}
<div style={{
          padding: "16px 24px", borderTop: "1px solid #e5e7eb",
          display: "flex", justifyContent: "flex-end", gap: 10,
        }}>
<button onClick={onClose} style={{
            padding: "10px 20px", borderRadius: 10, border: "1px solid #e5e7eb",
            background: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", color: "#374151",
          }}>Cancel</button>
<button onClick={onAccept} style={{
            padding: "10px 24px", borderRadius: 10, border: "none",
            background: "linear-gradient(90deg, #23649C, #0EA5E9)", color: "#fff",
            fontSize: 13, fontWeight: 700, cursor: "pointer",
          }}>I Agree</button>
</div>
</div>
</div>
  );
}
 
export default function SignupPage() {
  const [step, setStep] = useState(1); // 1 = email, 2 = temp password from mail, 3 = new password
  const [f, setF] = useState({
    name: "",
    email: "",
    tempPw: "",
    pw: "",
    pw2: "",
    agreeTerms: false,
    agreePrivacy: false,
  });
  const [challengeSession, setChallengeSession] = useState("");
  const [err, setErr] = useState({});
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState(null); // 'terms' | 'privacy'
  const [toast, setToast] = useState("");
 
  const on = (k) => (e) => {
    setErr({});
    setF({
      ...f,
      [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value,
    });
  };
 
  const bothAgreed = f.agreeTerms && f.agreePrivacy;
 
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };
 
  /* Step 1: Submit email */
  const submitEmail = (e) => {
    e.preventDefault();
    const x = {};
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = "Enter a valid email address.";
    setErr(x);
    if (Object.keys(x).length) return;
    setStep(2);
  };
 
  /* Step 2: Verify temporary password sent by Cognito */
  const submitTempPassword = async (e) => {
    e.preventDefault();
    const x = {};
    if (!f.tempPw.trim()) x.tempPw = "Enter the password sent to your email.";
    setErr(x);
    if (Object.keys(x).length) return;
 
    setLoading(true);
    try {
      if (!hasCognito) {
        setStep(3);
        return;
      }
      const data = await cognitoCall("InitiateAuth", {
        AuthFlow: "USER_PASSWORD_AUTH",
        ClientId: COGNITO_CLIENT_ID,
        AuthParameters: { USERNAME: f.email.trim(), PASSWORD: f.tempPw },
      });
      if (data.ChallengeName === "NEW_PASSWORD_REQUIRED") {
        setChallengeSession(data.Session);
        setStep(3);
      } else if (data.AuthenticationResult) {
        localStorage.setItem(SESSION_KEY, JSON.stringify({
          accessToken: data.AuthenticationResult.AccessToken,
          idToken: data.AuthenticationResult.IdToken,
          expiresAt: Date.now() + (data.AuthenticationResult.ExpiresIn || 3600) * 1000,
          user: { email: f.email.trim(), name: f.email.split("@")[0] },
        }));
        window.__navigate("/dashboard");
      }
    } catch (ex) {
      showToast(ex.message || "Invalid email or temporary password.");
    } finally {
      setLoading(false);
    }
  };
 
  /* Step 3: Set new permanent password + accept terms */
  const submitNewPassword = async (e) => {
    e.preventDefault();
    const x = {};
    if (!f.name.trim()) x.name = "Enter your full name.";
    if (f.pw.length < 8) x.pw = "Use at least 8 characters.";
    if (!f.pw2) x.pw2 = "Confirm your new password.";
    else if (f.pw2 !== f.pw) x.pw2 = "Passwords do not match.";
    setErr(x);
    if (Object.keys(x).length) return;
    if (!bothAgreed) {
      showToast("Please read and accept the Terms & Conditions and Privacy Policy to continue.");
      return;
    }
 
    setLoading(true);
    try {
      if (hasCognito) {
        const responses = { USERNAME: f.email.trim(), NEW_PASSWORD: f.pw };
        if (f.name.trim()) responses["userAttributes.name"] = f.name.trim();
        const data = await cognitoCall("RespondToAuthChallenge", {
          ClientId: COGNITO_CLIENT_ID,
          ChallengeName: "NEW_PASSWORD_REQUIRED",
          Session: challengeSession,
          ChallengeResponses: responses,
        });
        if (data.AuthenticationResult) {
          localStorage.setItem(SESSION_KEY, JSON.stringify({
            accessToken: data.AuthenticationResult.AccessToken,
            idToken: data.AuthenticationResult.IdToken,
            expiresAt: Date.now() + (data.AuthenticationResult.ExpiresIn || 3600) * 1000,
            user: { email: f.email.trim(), name: f.name.trim() },
          }));
        }
      }
      window.__navigate("/dashboard");
    } catch (ex) {
      showToast(ex.message || "Could not set new password.");
    } finally {
      setLoading(false);
    }
  };
 
  return (
<AuthLayout>
      {step === 1 && (
<form onSubmit={submitEmail} noValidate>
<Card
            title="Create your account"
            sub="Enter your email to continue."
>
<Field
              id="email"
              label="Email"
              icon="mail"
              type="email"
              placeholder="you@company.com"
              value={f.email}
              onChange={on("email")}
              error={err.email}
              autoComplete="email"
            />
<button className="ic-submit" type="submit">
              Continue
</button>
<p className="ic-foot">
              Already activated? <a href="/login">Log in</a>
</p>
</Card>
</form>
      )}
 
      {step === 2 && (
<form onSubmit={submitTempPassword} noValidate>
<Card
            title="Enter temporary password"
            sub={`Enter the password sent to ${f.email}.`}
>
<Field
              id="tempPw"
              label="Temporary Password"
              icon="shield"
              toggle
              placeholder="Enter password from email"
              value={f.tempPw}
              onChange={on("tempPw")}
              error={err.tempPw}
              autoComplete="one-time-code"
            />
<button className="ic-submit" type="submit" disabled={loading}>
              {loading ? "Verifying..." : "Verify & Continue"}
</button>
<p className="ic-foot">
              Wrong email?{" "}
<a href="/signup" onClick={(e) => { e.preventDefault(); setStep(1); setErr({}); }}>
                Change email
</a>
</p>
</Card>
</form>
      )}
 
      {step === 3 && (
<form onSubmit={submitNewPassword} noValidate>
<Card
            title="Set new password"
            sub={`Create a password for ${f.email}.`}
>
<Field id="name" label="Full Name" icon="user" placeholder="Jane Doe" value={f.name} onChange={on("name")} error={err.name} />
<Field id="pw" label="New Password" icon="lock" toggle placeholder="Min. 8 characters" value={f.pw} onChange={on("pw")} error={err.pw} autoComplete="new-password" />
<Field id="pw2" label="Confirm Password" icon="lock" toggle placeholder="Re-enter your password" value={f.pw2} onChange={on("pw2")} error={err.pw2} autoComplete="new-password" />
 
            <div style={{ margin: "1.4em 0 0.6em", display: "flex", flexDirection: "column", gap: "1em", fontSize: "1.55em" }}>
<div className="ic-check" style={{ opacity: f.agreeTerms ? 1 : 0.85, cursor: "pointer" }}
                onClick={(e) => { e.preventDefault(); if (!f.agreeTerms) { setModal("terms"); } }}>
<input type="checkbox" checked={f.agreeTerms} readOnly style={{ width: "1.3em", height: "1.3em", pointerEvents: "none" }} />
<span>
                  I agree to the{" "}
<span style={{ fontWeight: 700, color: "#23649C", textDecoration: "underline", textUnderlineOffset: 2 }}>
                    Terms &amp; Conditions
</span>
</span>
</div>
<div className="ic-check" style={{ opacity: f.agreePrivacy ? 1 : 0.85, cursor: "pointer" }}
                onClick={(e) => { e.preventDefault(); if (!f.agreePrivacy) { setModal("privacy"); } }}>
<input type="checkbox" checked={f.agreePrivacy} readOnly style={{ width: "1.3em", height: "1.3em", pointerEvents: "none" }} />
<span>
                  I agree to the{" "}
<span style={{ fontWeight: 700, color: "#23649C", textDecoration: "underline", textUnderlineOffset: 2 }}>
                    Privacy Policy
</span>
</span>
</div>
</div>
 
            <button
              className="ic-submit"
              type="submit"
              disabled={loading}
              style={{ opacity: bothAgreed ? 1 : 0.5 }}
>
              {loading ? "Saving..." : "Set Password & Continue"}
</button>
<p className="ic-foot">
              Already have an account? <a href="/login">Log in</a>
</p>
</Card>
</form>
      )}
 
      {modal && (
<TermsModal
          type={modal}
          onAccept={() => {
            setF((prev) => ({
              ...prev,
              [modal === "terms" ? "agreeTerms" : "agreePrivacy"]: true,
            }));
            setModal(null);
            setErr({});
          }}
          onClose={() => setModal(null)}
        />
      )}
 
      {/* Toast */}
      {toast && (
<div style={{
          position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)",
          padding: "12px 24px", borderRadius: 12, fontSize: 14, fontWeight: 500,
          background: "#0a2540", color: "#fff", zIndex: 10000,
          boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
          animation: "icm-up 0.25s ease-out",
        }}>
          {toast}
</div>
      )}
</AuthLayout>
  );
}