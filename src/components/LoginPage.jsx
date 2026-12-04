import { useState } from "react";
import AuthLayout, { Card, Field } from "./AuthLayout";

export default function LoginPage() {
  const [f, setF] = useState({ email: "", pw: "", remember: true });
  const [err, setErr] = useState({});
  const on = (k) => (e) =>
    setF({
      ...f,
      [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value,
    });

  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = "Enter a valid work email.";
    if (!f.pw) x.pw = "Enter your password.";
    setErr(x);
    if (!Object.keys(x).length) {
      window.__navigate("/dashboard");
    }
  };

  return (
    <AuthLayout>
      <form onSubmit={submit} noValidate>
        <Card
          title="Welcome back"
          sub="Log in to access your business insights."
        >
          <Field
            id="email"
            label="Work Email"
            icon="mail"
            type="email"
            placeholder="you@company.com"
            value={f.email}
            onChange={on("email")}
            error={err.email}
            autoComplete="email"
          />
          <Field
            id="pw"
            label="Password"
            icon="lock"
            toggle
            placeholder="Enter your password"
            value={f.pw}
            onChange={on("pw")}
            error={err.pw}
            autoComplete="current-password"
          />
          <div className="ic-row">
            <label className="ic-check">
              <input
                type="checkbox"
                checked={f.remember}
                onChange={on("remember")}
              />
              <span>Remember me</span>
            </label>
            <a href="/forgot-password">Forgot password?</a>
          </div>
          <button className="ic-submit" type="submit">
            Log In
          </button>
          <p className="ic-foot">
            New to InsightCast AI?{" "}
            <a href="/signup">Create an account</a>
          </p>
        </Card>
      </form>
    </AuthLayout>
  );
}
