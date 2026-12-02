import { TEMPLATES } from "./templates.js";

export const slugify = (s = "") =>
  s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim()
    .replace(/[\s_]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");

export const effectiveSlug = (data, settings) =>
  settings.slug || slugify(data.name) || "my-portfolio";

export const siteUrl = (slug) => `portfoliogenie.app/${slug}`;

// Picks black or white text for a given background color.
export function readableOn(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || "");
  if (!m) return "#fff";
  const n = parseInt(m[1], 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.4 ? "#111" : "#fff";
}

export function getChecklist(d) {
  const filled = (s) => !!s && s.trim().length > 0;
  return [
    { id: "info", step: 1, label: "Name and job title", done: filled(d.name) && filled(d.title),
      hint: "Add your full name and the job title you want." },
    { id: "about", step: 2, label: "About section", done: (d.about || "").trim().length >= 60,
      hint: "Write at least 60 characters about what you do." },
    { id: "skills", step: 3, label: "At least 3 skills", done: d.skills.length >= 3,
      hint: `Add ${Math.max(0, 3 - d.skills.length)} more skill${3 - d.skills.length === 1 ? "" : "s"}.` },
    { id: "project", step: 4, label: "A project with a description", done: filled(d.projectTitle) && (d.projectDesc || "").trim().length >= 40,
      hint: "Describe what you built in at least 40 characters." },
    { id: "metrics", step: 4, label: "Numbers in your project", done: /\d/.test(d.projectDesc || ""),
      hint: "Add a result, like requests per second or number of users." },
    { id: "exp", step: 5, label: "Experience and education", done: filled(d.role) && filled(d.education),
      hint: "Fill in your latest role and your education." },
    { id: "publish", step: 6, label: "Portfolio published", done: !!d.published,
      hint: "Publish when you’re ready to share the link." },
  ];
}
export const scoreOf = (items) => Math.round((items.filter((i) => i.done).length / items.length) * 100);

export function timeAgo(ts) {
  if (!ts) return "never";
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return "just now";
  const m = Math.floor(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} h ago`;
  return new Date(ts).toLocaleDateString();
}

// Validates an imported JSON file and keeps only known fields.
export function sanitizeImport(raw) {
  const src = raw && typeof raw === "object" && raw.data && typeof raw.data === "object" ? raw.data : raw;
  if (!src || typeof src !== "object" || Array.isArray(src)) return { error: "This file isn’t a portfolio JSON file." };
  const out = {};
  for (const k of ["name", "title", "about", "projectTitle", "projectDesc", "role", "education"])
    if (typeof src[k] === "string") out[k] = src[k];
  if (Array.isArray(src.skills))
    out.skills = [...new Set(src.skills.filter((s) => typeof s === "string" && s.trim()).map((s) => s.trim()))];
  if (TEMPLATES.some((t) => t.name === src.template)) out.template = src.template;
  if (typeof src.accent === "string" && /^#[0-9a-f]{6}$/i.test(src.accent)) out.accent = src.accent;
  if (!Object.keys(out).length) return { error: "No portfolio fields were found in this file." };
  return { data: out };
}
