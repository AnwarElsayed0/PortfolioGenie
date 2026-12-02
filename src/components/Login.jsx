import { useState } from "react";
import { useStore } from "../store.jsx";

const DEMO = { email: "sarah@example.com", password: "password123" };

export default function Login() {
  const { setUser, setPage } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Enter a valid email address.");
    if (password.length < 8) return setError("Password must be at least 8 characters.");
    if (email !== DEMO.email || password !== DEMO.password)
      return setError("Email or password is incorrect. Please try again.");
    setError("");
    setUser({ email });
    setPage("builder");
  };

  return (
    <div className="login">
      <aside className="hero">
        <div className="logo"><span className="logo-mark">✦</span> PortfolioGenie</div>
        <div>
          <h1>Turn your projects into a portfolio recruiters remember.</h1>
          <p>Sign in to pick up where you left off. Your drafts are saved automatically.</p>
        </div>
        <div className="score">
          <div className="row"><strong>Recruiter score</strong><span className="pill ok">▲ 12 this week</span></div>
          <div className="big">98 <small>of 100</small></div>
          <div className="bar"><i style={{ width: "98%" }} /></div>
          <p className="muted">“Built a distributed store handling 45,000 requests/sec.”</p>
        </div>
      </aside>

      <form className="loginform" onSubmit={submit} noValidate>
        <h2>Welcome back</h2>
        <p className="muted">Log in to your account to continue.</p>
        {error && <div className="alert" role="alert">{error}</div>}

        <label htmlFor="email">Email</label>
        <input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />

        <label htmlFor="pw">Password</label>
        <div className="pwwrap">
          <input id="pw" type={show ? "text" : "password"} placeholder="At least 8 characters" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="button" className="link" onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
        </div>

        <div className="row spread">
          <label className="check"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me</label>
          <button type="button" className="link">Forgot password?</button>
        </div>

        <button className="btn block" type="submit">Log in</button>
        <div className="divider"><span>or continue with</span></div>
        <button type="button" className="btn ghost block">Log in with GitHub</button>
        <p className="center muted">New here? <button type="button" className="link">Create an account</button></p>
        <p className="center hint">Demo: {DEMO.email} / {DEMO.password}</p>
      </form>
    </div>
  );
}
