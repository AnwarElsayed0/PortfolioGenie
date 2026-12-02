import { useStore } from "../store.jsx";

const LINKS = [["dashboard", "Dashboard"], ["builder", "Builder"], ["templates", "Templates"], ["settings", "Settings"]];

export default function Navbar() {
  const { page, setPage, theme, toggleTheme, setUser, reset } = useStore();
  return (
    <header className="nav">
      <strong className="brand">PortfolioGenie</strong>
      <nav>
        {LINKS.map(([id, label]) => (
          <button key={id} className={"navlink" + (page === id ? " on" : "")} onClick={() => setPage(id)}>
            {label}
          </button>
        ))}
      </nav>
      <div className="grow" />
      <button className="btn ghost" onClick={toggleTheme}>
        {theme === "light" ? "Dark mode" : "Light mode"}
      </button>
      <button className="btn" onClick={() => { reset(); setPage("builder"); }}>New portfolio</button>
      <button className="btn ghost" onClick={() => { setUser(null); setPage("login"); }}>Log out</button>
    </header>
  );
}
