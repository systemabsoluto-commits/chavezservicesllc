import { Phone, ChevronUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer style={{ background: "var(--bg-dark)", color: "white" }}>
      <div style={{ maxWidth: "var(--max-width)", margin: "0 auto", padding: "4rem 1.5rem 2rem" }}>
        <div
          className="footer-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1.5fr",
            gap: "3rem",
            marginBottom: "3rem",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "1rem" }}>
              <div
                style={{
                  width: 36,
                  height: 36,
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
            </div>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.875rem", lineHeight: 1.8, maxWidth: 350 }}>
              With over seven years of experience, we offer an extensive range of construction services to make your property stand out.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1.5px", color: "rgba(255,255,255,0.35)", marginBottom: "1.25rem" }}>
              Quick Links
            </h4>
            {["Home", "Services", "About", "Projects", "Contact Us"].map((link) => (
              <a key={link} href={`#${link.toLowerCase().replace(" ", "-").replace("contact-us", "contact")}`}
                style={{ display: "block", color: "rgba(255,255,255,0.55)", textDecoration: "none", fontSize: "0.875rem", padding: "0.3rem 0", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
              >
                {link}
              </a>
            ))}
          </div>

          <div>
            <h4 style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1.5px", color: "rgba(255,255,255,0.35)", marginBottom: "1.25rem" }}>
              Services
            </h4>
            {["Concrete", "Painting", "Welding", "Construction", "Tree Services"].map((s) => (
              <a key={s} href="#services"
                style={{ display: "block", color: "rgba(255,255,255,0.55)", textDecoration: "none", fontSize: "0.875rem", padding: "0.3rem 0", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
              >
                {s}
              </a>
            ))}
          </div>

          <div>
            <h4 style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1.5px", color: "rgba(255,255,255,0.35)", marginBottom: "1.25rem" }}>
              Free Estimate
            </h4>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.875rem", marginBottom: "1rem" }}>
              Call us for a free estimate on your next project.
            </p>
            <a href="tel:+14054218512"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "var(--accent)", textDecoration: "none", fontWeight: 600, fontSize: "1.05rem" }}
            >
              <Phone size={16} />
              (405) 421-8512
            </a>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.8rem" }}>
            &copy; {new Date().getFullYear()} Chavez Services LLC. All rights reserved.
          </p>
          <button onClick={scrollToTop}
            style={{ background: "rgba(201,54,54,0.12)", border: "none", borderRadius: 6, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--accent)", transition: "background 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,54,54,0.25)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(201,54,54,0.12)")}
          >
            <ChevronUp size={18} />
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .footer-grid { grid-template-columns: 1fr !important; gap: 2rem !important; } }
        @media (min-width: 769px) and (max-width: 1024px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } }
      `}</style>
    </footer>
  );
}
