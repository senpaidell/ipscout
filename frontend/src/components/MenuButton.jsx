// Burger button that opens and closes the mobile menu
export default function MenuButton({ isOpen, onToggle }) {
  return (
    <button
      className={isOpen ? "menu-button menu-button-open" : "menu-button"}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      aria-controls="site-nav"
      onClick={onToggle}
    >
      <span className="menu-line" />
      <span className="menu-line" />
      <span className="menu-line" />
    </button>
  );
}
