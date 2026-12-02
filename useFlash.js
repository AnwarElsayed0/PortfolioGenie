import { useState } from "react";

// Small toast helper: const [msg, flash] = useFlash(); flash("Saved");
export function useFlash() {
  const [msg, setMsg] = useState("");
  const flash = (m) => { setMsg(m); setTimeout(() => setMsg(""), 2500); };
  return [msg, flash];
}
