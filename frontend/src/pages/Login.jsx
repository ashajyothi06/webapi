import { useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../api/auth";
import { useAuth } from "../auth/AuthContext";
import "../styles/auth-pro.css";

export default function Login() {
  const nav = useNavigate();
  const { setAuth } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const canSubmit = useMemo(() => {
    return form.email.trim().length > 0 && form.password.length >= 6 && !loading;
  }, [form.email, form.password, loading]);

  function validate() {
    if (!form.email.includes("@")) return "Enter a valid email address.";
    if (form.password.length < 6) return "Password must be at least 6 characters.";
    return "";
  }

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");

    const v = validate();
    if (v) return setErr(v);

    try {
      setLoading(true);
      const data = await loginUser({
        email: form.email.trim(),
        password: form.password
      });
      setAuth(data.token);
      nav("/dashboard");
    } catch (e) {
      setErr(e?.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-top">
          <div className="auth-title">Welcome back</div>
          <div className="auth-sub">
            Sign in to access your dashboard and manage tasks securely.
          </div>
        </div>

        {err && <div className="errorBox">{err}</div>}

        <form onSubmit={onSubmit}>
          <div className="field">
            <div className="label">Email</div>
            <input
              className="input"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              autoComplete="email"
            />
          </div>

          <div className="field">
            <div className="label">Password</div>
            <div className="inlineRow">
              <input
                className="input"
                placeholder="••••••••"
                type={show ? "text" : "password"}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="btn"
                onClick={() => setShow((s) => !s)}
                aria-label="Toggle password visibility"
              >
                {show ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div style={{ marginTop: 14, display: "grid", gap: 10 }}>
            <button className="btn btnPrimary" disabled={!canSubmit} type="submit">
              {loading ? "Signing in..." : "Login"}
            </button>

            <button
              type="button"
              className="btn"
              onClick={() => {
                setForm({ email: "", password: "" });
                setErr("");
              }}
              disabled={loading}
            >
              Clear
            </button>
          </div>

          <div className="helperRow">
            <span>
              No account? <Link className="link" to="/register">Create one</Link>
            </span>
            <span style={{ opacity: 0.85 }}>
              Tip: Use the same email you registered with.
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
