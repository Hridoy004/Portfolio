import { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
];

export default function Navbar({ homePath = "" }) {
  const [open, setOpen] = useState(false);
  const getHomeHref = (href) => `${homePath}${href}`;

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a
          className="brand"
          href={getHomeHref("#home")}
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark">H</span>
          <span>Shahjahan Hridoy</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a key={link.name} href={getHomeHref(link.href)}>
              {link.name}
            </a>
          ))}
          <a className="nav-contact" href={getHomeHref("#contact")}>
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>

        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((isOpen) => !isOpen)}
        >
          {open ? <HiX size={25} /> : <HiMenuAlt3 size={25} />}
        </button>
      </div>
      <nav
        id="mobile-navigation"
        className={`mobile-nav${open ? " is-open" : ""}`}
        aria-label="Mobile navigation"
        hidden={!open}
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={getHomeHref(link.href)}
            onClick={() => setOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <a href={getHomeHref("#contact")} onClick={() => setOpen(false)}>
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
