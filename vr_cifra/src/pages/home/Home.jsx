import "./home.css";
import { Search, Menu } from "lucide-react";

export default function Home() {
  return (
    <nav className="navbar">

      <div className="header-actions">
        <img className="logo" src="../../logo.png" alt="VR Logo" />
        <Search size={45} />
        <Menu size={45} />
      </div>
    </nav>
  );
}
