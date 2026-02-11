import { useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../api/auth";
import { useAuth } from "../auth/AuthContext";
import "../styles/auth-pro.css";

export default function Register() {
  const nav = useNavigate();
  const { setAuth } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const canSubmit = useMemo(() => {
    return (
      form.name.trim().length >= 2 &&
      form.email.includes("@") &&
      form.password.length >= 6 &&
      form.password === form.confirmPassword &&
      !loading
    );
  }, [form, loading]);

  function validate() {
    if (form.name.trim().length < 2) return "Name must be at least 2 characters.";
    if (!form.email.includes("@")) return "Enter a valid email address.";
    if (form.password.length < 6) return "Password must be at least 6 characters.";
    if (form.password !== form.confirmPassword) return "Passwords do not match.";
    return "";
  }

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");

    const v = validate();
    if (v) return setErr(v);

    try {
      setLoading(true);
      const data = await registerUser({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password
      });
      setAuth(data.token);
      nav("/dashboard");
    } catch (e) {
      // your backend returns 409 for duplicate email
      setErr(e?.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-top">
          <div className="auth-title">Create your account</div>
          <div className="auth-sub">
            Register to access a secure dashboard with task management.
          </div>
        </div>

        {err && <div className="errorBox">{err}</div>}

        <form onSubmit={onSubmit}>
          <div className="field">
            <div className="label">Name</div>
            <input
              className="input"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              autoComplete="name"
            />
          </div>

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
                autoComplete="new-password"
              />
              <button
                type="button"
                className="btn"
                onClick={() => setShow((s) => !s)}
              >
                {show ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="field">
            <div className="label">Confirm Password</div>
            <div className="inlineRow">
              <input
                className="input"
                placeholder="••••••••"
                type={show2 ? "text" : "password"}
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="btn"
                onClick={() => setShow2((s) => !s)}
              >
                {show2 ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div style={{ marginTop: 14, display: "grid", gap: 10 }}>
            <button className="btn btnPrimary" disabled={!canSubmit} type="submit">
              {loading ? "Creating..." : "Create Account"}
            </button>

            <button
              type="button"
              className="btn"
              onClick={() => {
                setForm({ name: "", email: "", password: "", confirmPassword: "" });
                setErr("");
              }}
              disabled={loading}
            >
              Clear
            </button>
          </div>

          <div className="helperRow">
            <span>
              Already have an account?{" "}
              <Link className="link" to="/login">Login</Link>
            </span>
            <span style={{ opacity: 0.85 }}>
              Password must be 6+ characters.
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
