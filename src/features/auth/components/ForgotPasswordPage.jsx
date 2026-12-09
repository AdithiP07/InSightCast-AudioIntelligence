import { useState } from "react";
import AuthLayout, { Card, Field } from "./AuthLayout";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1); // 1=email, 2=code+newpw, 3=done
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [err, setErr] = useState({});

  const submitEmail = (e) => {
    e.preventDefault();
    const x = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) x.email = "Enter a valid work email.";
    setErr(x);
    if (!Object.keys(x).length) setStep(2);
  };

  const submitReset = (e) => {
    e.preventDefault();
    const x = {};
    if (!code.trim()) x.code = "Enter the verification code.";
    if (pw.length < 8) x.pw = "Use at least 8 characters.";
    if (pw2 !== pw) x.pw2 = "Passwords don't match.";
    setErr(x);
    if (!Object.keys(x).length) setStep(3);
  };

  if (step === 3) {
    return (
      <AuthLayout>
        <Card title="Password reset" sub="Your password has been updated successfully.">
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{
              width: 64, height: 64, borderRadius: "50%", margin: "0 auto 16px",
              background: "linear-gradient(135deg, #1F5F97, #0F87D7)",
              display: "grid", placeItems: "center"
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12l5 5L20 7" />
              </svg>
            </div>
            <p style={{ fontSize: "1.6em", color: "#404A57", fontWeight: 500, margin: "0 0 1.2em" }}>
              You can now log in with your new password.
            </p>
          </div>
          <button className="ic-submit" type="button" onClick={() => window.__navigate("/login")}>
            Back to Login
          </button>
        </Card>
      </AuthLayout>
    );
  }

  if (step === 2) {
    return (
      <AuthLayout>
        <form onSubmit={submitReset} noValidate>
          <Card title="Reset your password" sub={`We've sent a code to ${email}`}>
            <Field
              id="code"
              label="Verification Code"
              icon="shield"
              placeholder="Enter 6-digit code"
              value={code}
              onChange={(e) => { setCode(e.target.value); setErr({}); }}
              error={err.code}
              autoComplete="one-time-code"
            />
            <Field
              id="pw"
              label="New Password"
              icon="lock"
              toggle
              placeholder="Min. 8 characters"
              value={pw}
              onChange={(e) => { setPw(e.target.value); setErr({}); }}
              error={err.pw}
              autoComplete="new-password"
            />
            <Field
              id="pw2"
              label="Confirm New Password"
              icon="lock"
              toggle
              placeholder="Re-enter your password"
              value={pw2}
              onChange={(e) => { setPw2(e.target.value); setErr({}); }}
              error={err.pw2}
              autoComplete="new-password"
            />
            <button className="ic-submit" type="submit">
              Reset Password
            </button>
            <p className="ic-foot">
              Didn't receive a code?{" "}
              <a href="#" onClick={(e) => { e.preventDefault(); alert("Code resent to " + email); }}>Resend</a>
            </p>
          </Card>
        </form>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <form onSubmit={submitEmail} noValidate>
        <Card title="Forgot password?" sub="Enter your email and we'll send you a reset code.">
          <Field
            id="email"
            label="Work Email"
            icon="mail"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setErr({}); }}
            error={err.email}
            autoComplete="email"
          />
          <button className="ic-submit" type="submit">
            Send Reset Code
          </button>
          <p className="ic-foot">
            Remember your password?{" "}
            <a href="/login">Back to Login</a>
          </p>
        </Card>
      </form>
    </AuthLayout>
  );
}
