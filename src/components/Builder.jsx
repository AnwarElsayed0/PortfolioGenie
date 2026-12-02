import { useState } from "react";
import { useStore } from "../store.jsx";
import Preview from "./Preview.jsx";
import TemplatePicker from "./TemplatePicker.jsx";
import { improveAbout, improveProject } from "../ai.js";
import { TEMPLATES } from "../templates.js";
import { getChecklist, scoreOf } from "../portfolio.js";
import { exportZip } from "../export.js";
import { useFlash } from "../useFlash.js";

const STEPS = ["Info", "About", "Skills", "Projects", "Experience", "Publish"];

function Field({ label, children }) {
  return <div className="field"><label>{label}</label>{children}</div>;
}

function AiBox({ onImprove, onAccept, label, text, loading, suggestion }) {
  return (
    <>
      <button className="btn" onClick={onImprove} disabled={loading || !text.trim()}>
        {loading ? "Working…" : label}
      </button>
      {suggestion && (
        <div className="suggest">
          <p><b className="ok-text">Suggested rewrite:</b> {suggestion}</p>
          <button className="btn ghost" onClick={onAccept}>Use this version</button>
        </div>
      )}
    </>
  );
}

export default function Builder() {
  const { data, update, settings } = useStore();
  const [step, setStep] = useState(() => Number(localStorage.getItem("pg:step")) || 1);
  const [device, setDevice] = useState("desktop");
  const [skill, setSkill] = useState("");
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState("");
  const [toast, flash] = useFlash();

  const go = (n) => {
    const s = Math.min(6, Math.max(1, n));
    setStep(s); setSuggestion("");
    localStorage.setItem("pg:step", s);
  };

  const runAi = async (fn, text) => {
    setLoading(true);
    setSuggestion(await fn(text));
    setLoading(false);
  };

  const addSkill = (e) => {
    if (e.key !== "Enter") return;
    const v = skill.trim();
    if (v && !data.skills.some((s) => s.toLowerCase() === v.toLowerCase())) update({ skills: [...data.skills, v] });
    setSkill("");
  };

  const onExport = () => exportZip(data, settings).then(() => flash("Exported zip"));

  const form = {
    1: (
      <>
        <h3>Basic info</h3><p className="muted">Who are you and what do you do?</p>
        <Field label="Full name"><input value={data.name} onChange={(e) => update({ name: e.target.value })} /></Field>
        <Field label="Job title"><input value={data.title} onChange={(e) => update({ title: e.target.value })} /></Field>
      </>
    ),
    2: (
      <>
        <h3>About you</h3><p className="muted">Write a rough draft. The AI will polish it.</p>
        <Field label="About me"><textarea rows={4} value={data.about} onChange={(e) => update({ about: e.target.value })} /></Field>
        <AiBox label="Improve with AI" text={data.about} loading={loading} suggestion={suggestion}
          onImprove={() => runAi(improveAbout, data.about)}
          onAccept={() => { update({ about: suggestion }); setSuggestion(""); }} />
      </>
    ),
    3: (
      <>
        <h3>Skills</h3><p className="muted">Add the tools you use. Press Enter to add.</p>
        <Field label="Add a skill"><input placeholder="e.g. Go" value={skill} onChange={(e) => setSkill(e.target.value)} onKeyDown={addSkill} /></Field>
        <div className="chips">
          {data.skills.map((s) => (
            <span key={s} className="chip">{s}
              <button aria-label={`Remove ${s}`} onClick={() => update({ skills: data.skills.filter((x) => x !== s) })}>×</button>
            </span>
          ))}
        </div>
      </>
    ),
    4: (
      <>
        <h3>Projects</h3><p className="muted">Describe what you built and the result.</p>
        <Field label="Project title"><input value={data.projectTitle} onChange={(e) => update({ projectTitle: e.target.value })} /></Field>
        <Field label="What did you do?"><textarea rows={4} value={data.projectDesc} onChange={(e) => update({ projectDesc: e.target.value })} /></Field>
        <AiBox label="Rewrite with action verbs and metrics" text={data.projectDesc} loading={loading} suggestion={suggestion}
          onImprove={() => runAi(improveProject, data.projectDesc)}
          onAccept={() => { update({ projectDesc: suggestion }); setSuggestion(""); }} />
      </>
    ),
    5: (
      <>
        <h3>Experience and education</h3><p className="muted">Most recent first.</p>
        <Field label="Latest role"><input value={data.role} onChange={(e) => update({ role: e.target.value })} /></Field>
        <Field label="Education"><input value={data.education} onChange={(e) => update({ education: e.target.value })} /></Field>
      </>
    ),
    6: (
      <>
        <h3>Template and publish</h3><p className="muted">Switching template never deletes your data.</p>
        <div className="chips">
          {TEMPLATES.map((t) => t.name).map((t) => (
            <button key={t} className={"chip pick" + (data.template === t ? " on" : "")} onClick={() => update({ template: t })}>{t}</button>
          ))}
        </div>
        <div className="row gap">
          <button className="btn" onClick={() => { update({ published: true }); flash("Published"); }}>
            {data.published ? "Published ✓" : "Publish portfolio"}
          </button>
          <button className="btn ghost" onClick={onExport}>Export as ZIP</button>
        </div>
      </>
    ),
  }[step];

  return (
    <main className="wrap">
      <div className="head">
        <div>
          <h1>Build your portfolio</h1>
          <p className="muted">Step {step} of 6 · Saved automatically</p>
        </div>
        <div className="progress">
          <span className="muted">Portfolio completeness</span>
          <div className="bar"><i style={{ width: `${scoreOf(getChecklist(data))}%` }} /></div>
        </div>
      </div>

      <ol className="steps">
        {STEPS.map((s, i) => {
          const n = i + 1;
          return (
            <li key={s}>
              <button className={"step" + (n === step ? " cur" : "")} onClick={() => go(n)}>
                <span className={"dot" + (n < step ? " done" : "")}>{n < step ? "✓" : n}</span>{s}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="cols">
        <section className="card">
          {form}
          <div className="row spread nav-row">
            <button className="btn ghost" onClick={() => go(step - 1)} disabled={step === 1}>Back</button>
            {step < 6
              ? <button className="btn" onClick={() => go(step + 1)}>Save and continue</button>
              : <button className="btn" onClick={() => flash("Portfolio saved")}>Finish</button>}
          </div>
        </section>

        <section className="card sticky">
          <div className="row spread wrapx gap">
            <h3>Live preview</h3>
            <TemplatePicker />
            <div className="seg" role="tablist">
              {["desktop", "tablet", "mobile"].map((d) => (
                <button key={d} role="tab" aria-selected={device === d} className={device === d ? "on" : ""} onClick={() => setDevice(d)}>
                  {d[0].toUpperCase() + d.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <Preview device={device} />
        </section>
      </div>
      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  );
}
