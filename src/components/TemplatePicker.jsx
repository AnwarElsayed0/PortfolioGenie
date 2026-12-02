import { useStore } from "../store.jsx";
import { TEMPLATES } from "../templates.js";

// Dropdown to switch template without leaving the page you're on.
export default function TemplatePicker() {
  const { data, update } = useStore();
  return (
    <label className="picker">
      <span className="muted">Template</span>
      <select className="select" value={data.template} onChange={(e) => update({ template: e.target.value })}>
        {TEMPLATES.map((t) => <option key={t.name}>{t.name}</option>)}
      </select>
    </label>
  );
}
