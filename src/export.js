import { effectiveSlug } from "./portfolio.js";

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function save(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

export function exportJson(data) {
  save(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }), "resume.json");
}

export async function exportZip(data, settings) {
  const { default: JSZip } = await import("jszip");
  const zip = new JSZip();
  const title = settings.metaTitle || `${data.name} — ${data.title}`;
  const desc = settings.metaDesc || data.about;
  zip.file("resume.json", JSON.stringify(data, null, 2));
  zip.file("index.html", `<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<h1>${esc(data.name)}</h1><p>${esc(data.title)}</p><h2>About</h2><p>${esc(data.about)}</p>
<h2>Skills</h2><p>${data.skills.map(esc).join(", ")}</p><h2>${esc(data.projectTitle)}</h2><p>${esc(data.projectDesc)}</p>
<h2>Experience</h2><p>${esc(data.role)}</p><h2>Education</h2><p>${esc(data.education)}</p>`);
  save(await zip.generateAsync({ type: "blob" }), `${effectiveSlug(data, settings)}.zip`);
}
