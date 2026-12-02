import { useState } from "react";
import { useStore } from "../store.jsx";
import { useFlash } from "../useFlash.js";
import { ACCENTS } from "../templates.js";
import { effectiveSlug, siteUrl, sanitizeImport, slugify } from "../portfolio.js";
import { exportJson, exportZip } from "../export.js";

const SLUG_RE = /^[a-z0-9][a-z0-9-]{1,28}[a-z0-9]$/;

// Two-step button: the first click asks, the second one does it.
function Confirm({ label, question, action, onConfirm }) {
  const [ask, setAsk] = useState(false);
  if (!ask) return <button className="btn ghost danger-text" onClick={() => setAsk(true)}>{label}</button>;
  return (
    <div className="confirm" role="alertdialog" aria-label={question}>
      <p>{question}</p>
      <div className="row gap">
        <button className="btn danger" onClick={() => { setAsk(false); onConfirm(); }}>{action}</button>
        <button className="btn ghost" onClick={() => setAsk(false)}>Cancel</button>
      </div>
    </div>
  );
}

export default function Settings() {
  const { user, data, update, settings, updateSettings, theme, setTheme, setUser, setPage, reset, importData, wipeAll } = useStore();
  const [toast, flash] = useFlash();

  const savedSlug = effectiveSlug(data, settings);
  const [slug, setSlug] = useState(savedSlug);
  const [metaTitle, setMetaTitle] = useState(settings.metaTitle);
  const [metaDesc, setMetaDesc] = useState(settings.metaDesc);
  const [error, setError] = useState("");
  const [importError, setImportError] = useState("");

  const dirty = slug !== savedSlug || metaTitle !== settings.metaTitle || metaDesc !== settings.metaDesc;
  const shownTitle = metaTitle || `${data.name} — ${data.title}`;
  const shownDesc = metaDesc || data.about;

  const savePage = (e) => {
    e.preventDefault();
    const clean = slugify(slug);
    if (!SLUG_RE.test(clean)) return setError("Use 3–30 letters, numbers or hyphens. It must start and end with a letter or number.");
    setError("");
    setSlug(clean);
    updateSettings({ slug: clean, metaTitle: metaTitle.trim(), metaDesc: metaDesc.trim() });
    flash("Saved");
  };

  const onImport = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      const res = sanitizeImport(JSON.parse(await file.text()));
      if (res.error) return setImportError(res.error);
      importData(res.data);
      setImportError("");
      setSlug(slugify(res.data.name || "") || "my-portfolio");
      setMetaTitle(""); setMetaDesc("");
      flash("Imported");
    } catch {
      setImportError("This file isn’t valid JSON.");
    }
  };

  return (
    <main className="wrap narrow">
      <div className="head">
        <div>
          <h1>Settings</h1>
          <p className="muted">Appearance changes apply right away. Portfolio page settings need Save changes.</p>
        </div>
      </div>

      <div className="stack">
        <section className="card">
          <h3>Account</h3>
          <div className="srow">
            <div><b>Email</b><p className="muted">{user?.email}</p></div>
            <button className="btn ghost" onClick={() => { setUser(null); setPage("login"); }}>Log out</button>
          </div>
        </section>

        <section className="card">
          <h3>Appearance</h3>
          <div className="srow">
            <div><b>App theme</b><p className="muted">Applies to PortfolioGenie, not to your portfolio.</p></div>
            <div className="seg">
              <button className={theme === "light" ? "on" : ""} onClick={() => setTheme("light")}>Light</button>
              <button className={theme === "dark" ? "on" : ""} onClick={() => setTheme("dark")}>Dark</button>
            </div>
          </div>
          <div className="srow">
            <div><b>Portfolio accent color</b><p className="muted">Used by every template.</p></div>
            <div className="swatches">
              {[...new Set([...ACCENTS, data.accent])].map((c) => (
                <button key={c} aria-label={`Accent ${c}`} className={"sw" + (data.accent === c ? " on" : "")} style={{ background: c }} onClick={() => update({ accent: c })} />
              ))}
              <label className="sw custom" title="Pick a custom color">
                <span className="sr">Custom accent color</span>
                <input type="color" value={data.accent} onChange={(e) => update({ accent: e.target.value })} />
              </label>
            </div>
          </div>
        </section>

        <form className="card" onSubmit={savePage} noValidate>
          <div className="row spread wrapx">
            <h3>Portfolio page</h3>
            <span className={"pill " + (data.published ? "ok" : "off")}>{data.published ? "● Published" : "● Draft"}</span>
          </div>
          <p className="muted">The address and the text search engines show for your portfolio.</p>

          <div className="field">
            <label htmlFor="slug">Public address</label>
            <div className="affix">
              <span aria-hidden="true">portfoliogenie.app/</span>
              <input id="slug" value={slug} aria-describedby="slug-err" onChange={(e) => setSlug(e.target.value.toLowerCase())} />
            </div>
            {error && <p id="slug-err" className="err" role="alert">{error}</p>}
          </div>
          <div className="field">
            <label htmlFor="mt">Page title</label>
            <input id="mt" placeholder={`${data.name} — ${data.title}`} value={metaTitle} maxLength={70} onChange={(e) => setMetaTitle(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="md">Page description</label>
            <textarea id="md" rows={3} placeholder={data.about} value={metaDesc} maxLength={160} onChange={(e) => setMetaDesc(e.target.value)} />
            <p className="muted small right">{metaDesc.length} / 160</p>
          </div>

          <div className="serp" aria-label="Search result preview">
            <span className="serp-url">{siteUrl(SLUG_RE.test(slugify(slug)) ? slugify(slug) : savedSlug)}</span>
            <strong>{shownTitle}</strong>
            <p>{shownDesc}</p>
          </div>

          <div className="row gap wrapx nav-row">
            <button className="btn" type="submit" disabled={!dirty}>Save changes</button>
            <button className="btn ghost" type="button" onClick={() => { update({ published: !data.published }); flash(data.published ? "Unpublished" : "Published"); }}>
              {data.published ? "Unpublish" : "Publish"}
            </button>
          </div>
        </form>

        <section className="card">
          <h3>Your data</h3>
          <p className="muted">Everything is stored in this browser. Download a copy to keep it safe or move it.</p>
          <div className="row gap wrapx">
            <button className="btn ghost" onClick={() => { exportJson(data); flash("Exported JSON"); }}>Export as JSON</button>
            <button className="btn ghost" onClick={() => exportZip(data, settings).then(() => flash("Exported zip"))}>Export as ZIP</button>
            <label className="btn ghost filebtn">
              Import JSON
              <input type="file" accept="application/json,.json" onChange={onImport} />
            </label>
          </div>
          {importError && <p className="err" role="alert">{importError}</p>}
          <p className="muted small">Importing replaces your current portfolio content.</p>
        </section>

        <section className="card danger-zone">
          <h3>Danger zone</h3>
          <div className="srow">
            <div><b>Start a new portfolio</b><p className="muted">Clears your content and page settings. Your account stays.</p></div>
            <Confirm label="Start new portfolio" question="Clear your current portfolio?" action="Clear portfolio"
              onConfirm={() => { reset(); setPage("builder"); }} />
          </div>
          <div className="srow">
            <div><b>Delete all my data</b><p className="muted">Removes everything saved in this browser and logs you out.</p></div>
            <Confirm label="Delete all data" question="Delete everything and log out?" action="Delete everything" onConfirm={wipeAll} />
          </div>
        </section>
      </div>
      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  );
}
