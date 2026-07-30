import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 1000,
        padding: scrolled ? "0 0" : "0 0",
        background: scrolled ? "rgba(15,36,64,0.97)" : "var(--bg-dark)",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        transition: "background 0.3s",
      }}
    >
      <div
        style={{
          maxWidth: "var(--max-width)",
          margin: "0 auto",
          padding: "0 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72,
        }}
      >
        <a href="#home" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.625rem" }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 6,
              background: "var(--accent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
              fontSize: "1.125rem",
              color: "white",
            }}
          >
            CS
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: "1rem", color: "white", lineHeight: 1.2 }}>
              Chavez Services
            </div>
            <div style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 1 }}>
              General Contractor
            </div>
          </div>
        </a>

        <div style={{ display: "flex", alignItems: "center", gap: "2.5rem" }}>
          <div className="nav-links" style={{ display: "flex", gap: "2rem" }}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  color: "rgba(255,255,255,0.65)",
                  textDecoration: "none",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  transition: "color 0.2s",
                  letterSpacing: "0.3px",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.65)")}
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="nav-cta" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <a
              href="tel:+14054218512"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                color: "rgba(255,255,255,0.7)",
                textDecoration: "none",
                fontSize: "0.85rem",
                fontWeight: 500,
              }}
            >
              <Phone size={14} />
              <span>(405) 421-8512</span>
            </a>
            <a
              href="#contact"
              className="btn"
              style={{
                background: "var(--accent)",
                color: "white",
                padding: "0.5rem 1.25rem",
                fontSize: "0.8rem",
                fontWeight: 600,
                borderRadius: 4,
              }}
            >
              Get a Quote
            </a>
          </div>
          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            style={{
              display: "none",
              background: "none",
              border: "none",
              color: "white",
              cursor: "pointer",
              padding: "0.25rem",
            }}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          style={{
            background: "var(--bg-dark)",
            padding: "1rem 1.5rem 1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{ color: "rgba(255,255,255,0.8)", textDecoration: "none", fontSize: "1rem", padding: "0.25rem 0" }}
            >
              {link.label}
            </a>
          ))}
          <a href="tel:+14054218512" style={{ color: "var(--accent)", textDecoration: "none", fontSize: "1rem", paddingTop: "0.5rem" }}>
            (405) 421-8512
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .nav-cta a:first-child { display: none !important; }
          .menu-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
