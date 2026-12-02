import { useStore } from "./store.jsx";
import Login from "./components/Login.jsx";
import Navbar from "./components/Navbar.jsx";
import Builder from "./components/Builder.jsx";
import Templates from "./components/Templates.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Settings from "./components/Settings.jsx";

export default function App() {
  const { page, user } = useStore();
  if (!user || page === "login") return <Login />;
  return (
    <>
      <Navbar />
      {page === "builder" && <Builder />}
      {page === "templates" && <Templates />}
      {page === "dashboard" && <Dashboard />}
      {page === "settings" && <Settings />}
    </>
  );
}
