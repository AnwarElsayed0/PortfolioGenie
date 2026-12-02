import { createContext, useContext, useEffect, useState } from "react";

const DEFAULT = {
  name: "Sarah Chen",
  title: "Distributed Systems Engineer",
  about: "I build backend systems and like making them fast.",
  skills: ["Go", "Kubernetes", "PostgreSQL"],
  projectTitle: "HyperScale KV",
  projectDesc: "Made a key-value database that is fast.",
  role: "Backend Engineer, Nile Labs (2024–now)",
  education: "B.Sc. Computer Science, Cairo University",
  template: "Minimal Terminal",
  accent: "#5046d5",
  published: false,
};
const DEFAULT_SETTINGS = { slug: "", metaTitle: "", metaDesc: "" };
const KEYS = ["pg:data", "pg:settings", "pg:theme", "pg:user", "pg:step"];

const Ctx = createContext(null);
const read = (k, d) => {
  try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; }
};

export function StoreProvider({ children }) {
  const [data, setData] = useState(() => ({ ...DEFAULT, ...read("pg:data", {}) }));
  const [settings, setSettings] = useState(() => ({ ...DEFAULT_SETTINGS, ...read("pg:settings", {}) }));
  const [theme, setTheme] = useState(() => read("pg:theme", "light"));
  const [user, setUser] = useState(() => read("pg:user", null));
  const [page, setPage] = useState(() => (read("pg:user", null) ? "builder" : "login"));

  useEffect(() => localStorage.setItem("pg:data", JSON.stringify(data)), [data]);
  useEffect(() => localStorage.setItem("pg:settings", JSON.stringify(settings)), [settings]);
  useEffect(() => {
    localStorage.setItem("pg:theme", JSON.stringify(theme));
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => localStorage.setItem("pg:user", JSON.stringify(user)), [user]);

  const update = (patch) => setData((d) => ({ ...d, ...patch, updatedAt: Date.now() }));
  const updateSettings = (patch) => setSettings((s) => ({ ...s, ...patch }));
  const reset = () => {
    localStorage.setItem("pg:step", "1");
    setData({ ...DEFAULT, updatedAt: Date.now() });
    setSettings(DEFAULT_SETTINGS);
  };
  // Replaces the portfolio content with an imported file (already validated).
  const importData = (patch) => {
    setData({ ...DEFAULT, ...patch, published: false, updatedAt: Date.now() });
    setSettings(DEFAULT_SETTINGS);
  };
  const wipeAll = () => {
    KEYS.forEach((k) => localStorage.removeItem(k));
    setData(DEFAULT);
    setSettings(DEFAULT_SETTINGS);
    setTheme("light");
    setUser(null);
    setPage("login");
  };
  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <Ctx.Provider value={{ data, update, reset, importData, wipeAll, settings, updateSettings, theme, setTheme, toggleTheme, user, setUser, page, setPage }}>
      {children}
    </Ctx.Provider>
  );
}
export const useStore = () => useContext(Ctx);
