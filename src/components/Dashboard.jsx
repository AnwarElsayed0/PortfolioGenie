import { useStore } from "../store.jsx";
import Preview from "./Preview.jsx";
import TemplatePicker from "./TemplatePicker.jsx";
import { useFlash } from "../useFlash.js";
import { getChecklist, scoreOf, timeAgo, effectiveSlug, siteUrl } from "../portfolio.js";
import { exportZip } from "../export.js";

export default function Dashboard() {
  const { data, update, settings, setPage } = useStore();
  const [toast, flash] = useFlash();
  const items = getChecklist(data);
  const score = scoreOf(items);
  const next = items.find((i) => !i.done);
  const url = siteUrl(effectiveSlug(data, settings));

  const edit = (step) => { localStorage.setItem("pg:step", step); setPage("builder"); };
  const togglePublish = () => {
    update({ published: !data.published });
    flash(data.published ? "Unpublished" : "Published");
  };

  return (
    <main className="wrap">
      <div className="head">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">{data.updatedAt ? `Last edited ${timeAgo(data.updatedAt)}` : "Not edited yet"} · Saved automatically</p>
        </div>
        <button className="btn" onClick={() => edit(next ? next.step : 1)}>
          {next ? "Continue editing" : "Edit portfolio"}
        </button>
      </div>

      <div className="cols">
        <div className="stack">
          <section className="card">
            <div className="row spread wrapx">
              <div>
                <span className={"pill " + (data.published ? "ok" : "off")}>{data.published ? "● Published" : "● Draft"}</span>
                <h3 className="url">{url}</h3>
              </div>
              <div className="row gap wrapx">
                <button className="btn ghost" onClick={() => exportZip(data, settings).then(() => flash("Exported zip"))}>Export as ZIP</button>
                <button className="btn" onClick={togglePublish}>{data.published ? "Unpublish" : "Publish"}</button>
              </div>
            </div>
            <dl className="facts">
              <div><dt>Template</dt><dd>{data.template} <button className="link" onClick={() => setPage("templates")}>Change</button></dd></div>
              <div><dt>Skills</dt><dd>{data.skills.length}</dd></div>
              <div><dt>Address</dt><dd><button className="link" onClick={() => setPage("settings")}>Edit in Settings</button></dd></div>
            </dl>
          </section>

          <section className="card">
            <div className="row spread">
              <h3>Portfolio completeness</h3>
              <strong className="score-num">{score}%</strong>
            </div>
            <div className="bar" role="progressbar" aria-valuenow={score} aria-valuemin={0} aria-valuemax={100} aria-label="Portfolio completeness">
              <i style={{ width: `${score}%` }} />
            </div>
            <ul className="todo">
              {items.map((i) => (
                <li key={i.id} className={i.done ? "done" : ""}>
                  <span className="tick" aria-hidden="true">{i.done ? "✓" : ""}</span>
                  <div className="grow">
                    <span className="todo-label">{i.label}</span>
                    {!i.done && <p className="muted small">{i.hint}</p>}
                  </div>
                  {!i.done && <button className="link" onClick={() => edit(i.step)}>
                    {i.id === "publish" ? "Go to publish" : "Fix"}<span className="sr"> {i.label}</span>
                  </button>}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="card sticky">
          <div className="row spread wrapx gap">
            <h3>Live preview</h3>
            <TemplatePicker />
          </div>
          <Preview />
        </section>
      </div>
      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  );
}
