import { useState } from "react";
import GitHubLink from "./GitHubLink.jsx";
import MenuButton from "./MenuButton.jsx";

const PAGES = [
  { id: "home", label: "Home" },
  { id: "lookup", label: "Look Up" },
  { id: "subnet", label: "Subnet" },
  { id: "history", label: "History" },
];

// Header
export default function SiteHeader({ page, onNavigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Go to a page and close the mobile menu
  function goTo(pageId) {
    setIsMenuOpen(false);
    onNavigate(pageId);
  }

  return (
    <header className="site-header">
      <button className="wordmark" aria-label="IPScout home" onClick={() => goTo("home")}>
        <img className="logo" src="/logo.svg" alt="" />
      </button>
      <nav id="site-nav" className={isMenuOpen ? "nav-group nav-group-open" : "nav-group"}>
        {PAGES.map((item) => (
          <button
            key={item.id}
            className={item.id === page ? "nav-item nav-item-active" : "nav-item"}
            aria-current={item.id === page ? "page" : undefined}
            onClick={() => goTo(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <MenuButton isOpen={isMenuOpen} onToggle={() => setIsMenuOpen(!isMenuOpen)} />
      <div className="header-contact">
        <GitHubLink href="https://github.com/senpaidell/ipscout" />
      </div>
    </header>
  );
}
