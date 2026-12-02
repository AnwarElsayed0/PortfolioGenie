import { useState } from "react";
import { useStore } from "../store.jsx";
import Preview from "./Preview.jsx";
import { TEMPLATES, CATS, ACCENTS } from "../templates.js";
import { effectiveSlug, siteUrl } from "../portfolio.js";


function Thumb({ kind }) {
  if (kind === "term") return <div className="thumb term"><code>$ cat stack.txt<br />Go, Rust, Kubernetes<br />$ whoami<br />sarah-chen</code></div>;
  if (kind === "bento") return <div className="thumb bento"><b>Bento grid</b><div><i /><i /></div></div>;
  if (kind === "brut") return <div className="thumb brut">BUILD.<br />SHIP.<br />REPEAT.</div>;
  if (kind === "staff") return <div className="thumb staff"><b>Staff Engineer Dossier</b><span>12 design docs · 4 patents</span></div>;
  if (kind === "note") return <div className="thumb note"><b>Notebook</b><span>Weekly notes, write-ups</span></div>;
  return <div className="thumb light"><b>Sarah Chen</b><span>Distributed Systems Engineer</span></div>;
}

export default function Templates() {
  const { data, update, settings, theme, setTheme } = useStore();
  const [cat, setCat] = useState("All");
  const [accent, setAccent] = useState(data.accent);
  const [customizing, setCustomizing] = useState(data.template);
  const [msg, setMsg] = useState("");
  const list = TEMPLATES.filter((t) => cat === "All" || t.cat === cat);

  return (
    <main className="wrap">
      <div className="head">
        <div>
          <h1>Choose a template</h1>
          <p className="muted">Every template is readable by recruiter software. Switching never deletes your content.</p>
        </div>
        <div className="seg">
          <button className={theme === "dark" ? "on" : ""} onClick={() => setTheme("dark")}>Dark</button>
          <button className={theme === "light" ? "on" : ""} onClick={() => setTheme("light")}>Light</button>
        </div>
      </div>

      <div className="chips tall">
        {CATS.map((c) => (
          <button key={c} className={"chip pick" + (cat === c ? " on" : "")} onClick={() => setCat(c)}>
            {c === "All" ? `All ${TEMPLATES.length}` : c}
          </button>
        ))}
      </div>

      <div className="cols tpl">
        <div>
          {data.published && (
            <div className="card inuse row spread">
              <div><span className="pill ok">● In use</span>
                <strong> {siteUrl(effectiveSlug(data, settings))}</strong>
                <p className="muted">{data.template} · published</p></div>
              <button className="btn ghost">View report</button>
            </div>
          )}
          <div className="grid">
            {list.map((t) => (
              <article key={t.name} className="card">
                <Thumb kind={t.kind} />
                <div className="row spread"><h3>{t.name}</h3><span className="pill ok">{t.badge}</span></div>
                <p className="muted">{t.desc}</p>
                <div className="row gap">
                  {data.template === t.name
                    ? <button className="btn" onClick={() => setCustomizing(t.name)}>Customize</button>
                    : <button className="btn" onClick={() => { update({ template: t.name }); setCustomizing(t.name); }}>Use template</button>}
                  {customizing !== t.name && <button className="btn ghost" onClick={() => setCustomizing(t.name)}>Preview</button>}
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="card side">
          <h3>Customize</h3>
          <p className="muted">Template: {customizing}</p>
          <Preview template={customizing} accent={accent} device="mobile" />
          <b>Accent color</b>
          <div className="swatches">
            {[...new Set([...ACCENTS, data.accent])].map((c) => (
              <button key={c} aria-label={`Accent ${c}`} className={"sw" + (accent === c ? " on" : "")} style={{ background: c }} onClick={() => setAccent(c)} />
            ))}
          </div>
          <b>Fonts</b>
          <p className="muted">Headings and body: Poppins<br />Code: monospace</p>
          <div className="stats"><div><strong>94%</strong><span>ATS pass rate</span></div><div><strong>4 KB</strong><span>Page size</span></div></div>
          <ul className="ticks">
            <li>No client-side scripts needed</li><li>Exports a JSON Resume file</li><li>Works on phones</li>
          </ul>
          <button className="btn block" onClick={() => { update({ accent, template: customizing }); setMsg("Applied to portfolio"); setTimeout(() => setMsg(""), 2000); }}>
            Apply to portfolio
          </button>
          {msg && <p className="ok-text center" role="status">{msg}</p>}
        </aside>
      </div>
    </main>
  );
}
