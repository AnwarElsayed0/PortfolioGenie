import { useStore } from "../store.jsx";
import { TEMPLATES } from "../templates.js";
import { readableOn, slugify } from "../portfolio.js";

const has = (s) => !!s && s.trim().length > 0;
const Chips = ({ skills }) => (
  <div className="chips">{skills.map((s) => <span key={s} className="chip tinted">{s}</span>)}</div>
);

function Term({ d, name }) {
  return (
    <>
      <p className="cmd"><span>$</span> whoami</p>
      <h2>{name}</h2>
      {has(d.title) && <p className="dim">{d.title}</p>}
      {has(d.about) && <><p className="cmd"><span>$</span> cat about.txt</p><p>{d.about}</p></>}
      {d.skills.length > 0 && (
        <><p className="cmd"><span>$</span> ls skills/</p>
          <p className="files">{d.skills.map((s) => <span key={s}>{s}</span>)}</p></>
      )}
      {(has(d.projectTitle) || has(d.projectDesc)) && (
        <><p className="cmd"><span>$</span> cat projects/{slugify(d.projectTitle) || "project"}.md</p>
          <h4>{d.projectTitle}</h4><p>{d.projectDesc}</p></>
      )}
      {has(d.role) && <><p className="cmd"><span>$</span> cat experience.txt</p><p>{d.role}</p></>}
      {has(d.education) && <><p className="cmd"><span>$</span> cat education.txt</p><p>{d.education}</p></>}
    </>
  );
}

function Bento({ d, name }) {
  return (
    <div className="bt-grid">
      <div className="bt hero"><h2>{name}</h2>{has(d.title) && <p>{d.title}</p>}</div>
      {has(d.about) && <div className="bt"><h4>About</h4><p>{d.about}</p></div>}
      {d.skills.length > 0 && <div className="bt"><h4>Stack</h4><Chips skills={d.skills} /></div>}
      {(has(d.projectTitle) || has(d.projectDesc)) && (
        <div className="bt wide"><h4>{d.projectTitle || "Project"}</h4><p>{d.projectDesc}</p></div>
      )}
      {has(d.role) && <div className="bt"><h4>Experience</h4><p>{d.role}</p></div>}
      {has(d.education) && <div className="bt"><h4>Education</h4><p>{d.education}</p></div>}
    </div>
  );
}

function Brut({ d, name }) {
  return (
    <>
      <header><h2>{name}</h2>{has(d.title) && <span className="tag">{d.title}</span>}</header>
      {has(d.about) && <section><h4>About</h4><p>{d.about}</p></section>}
      {d.skills.length > 0 && <section><h4>Skills</h4><Chips skills={d.skills} /></section>}
      {(has(d.projectTitle) || has(d.projectDesc)) && <section><h4>{d.projectTitle || "Project"}</h4><p>{d.projectDesc}</p></section>}
      {has(d.role) && <section><h4>Experience</h4><p>{d.role}</p></section>}
      {has(d.education) && <section><h4>Education</h4><p>{d.education}</p></section>}
    </>
  );
}

function Staff({ d, name }) {
  return (
    <>
      <header><h2>{name}</h2>{has(d.title) && <p className="dim">{d.title}</p>}</header>
      {has(d.about) && <><h4>Summary</h4><p>{d.about}</p></>}
      {d.skills.length > 0 && <><h4>Core skills</h4><p>{d.skills.join(", ")}</p></>}
      {(has(d.projectTitle) || has(d.projectDesc)) && (
        <><h4>Case study</h4><div className="case"><strong>{d.projectTitle}</strong><p>{d.projectDesc}</p></div></>
      )}
      {has(d.role) && <><h4>Career</h4><p>{d.role}</p></>}
      {has(d.education) && <><h4>Education</h4><p>{d.education}</p></>}
    </>
  );
}

function Note({ d, name }) {
  return (
    <>
      <h2>{name}</h2>
      {has(d.title) && <p className="dim">{d.title}</p>}
      {has(d.about) && <><h4>About</h4><p>{d.about}</p></>}
      {d.skills.length > 0 && <><h4>Skills</h4><p>{d.skills.join(" · ")}</p></>}
      {(has(d.projectTitle) || has(d.projectDesc)) && <><h4>{d.projectTitle || "Project"}</h4><p>{d.projectDesc}</p></>}
      {has(d.role) && <><h4>Experience</h4><p>{d.role}</p></>}
      {has(d.education) && <><h4>Education</h4><p>{d.education}</p></>}
    </>
  );
}

function Light({ d, name }) {
  return (
    <>
      <h2>{name}</h2>
      {has(d.title) && <p className="dim">{d.title}</p>}
      {has(d.about) && <><h4>About</h4><p>{d.about}</p></>}
      {d.skills.length > 0 && <><h4>Skills</h4><Chips skills={d.skills} /></>}
      {(has(d.projectTitle) || has(d.projectDesc)) && <><h4>{d.projectTitle || "Project"}</h4><p>{d.projectDesc}</p></>}
      {has(d.role) && <><h4>Experience</h4><p>{d.role}</p></>}
      {has(d.education) && <><h4>Education</h4><p>{d.education}</p></>}
    </>
  );
}

const LAYOUTS = { term: Term, bento: Bento, brut: Brut, staff: Staff, note: Note, light: Light };

// `template` and `accent` override the saved values, so the Templates page
// can preview a choice before it is applied.
export default function Preview({ device = "desktop", template, accent }) {
  const { data: d } = useStore();
  const tpl = TEMPLATES.find((t) => t.name === (template ?? d.template)) ?? TEMPLATES[0];
  const acc = accent ?? d.accent;
  const Layout = LAYOUTS[tpl.kind];
  const w = { desktop: "100%", tablet: "640px", mobile: "360px" }[device];
  return (
    <div className="preview-frame">
      <article className={`resume t-${tpl.kind}`} aria-label={`${tpl.name} preview`}
        style={{ maxWidth: w, "--accent": acc, "--on-accent": readableOn(acc) }}>
        <Layout d={d} name={has(d.name) ? d.name : "Your name"} />
      </article>
    </div>
  );
}
