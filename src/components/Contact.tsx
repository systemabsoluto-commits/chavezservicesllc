import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    q: "How do I get a free estimate?",
    a: "You can contact us by calling (405) 421-8512 or filling out our contact form. We'll respond within 24 hours to schedule a free on-site consultation.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes, we are a fully licensed and insured construction company in Oklahoma. You can trust us with your property.",
  },
  {
    q: "How long has your company been in business?",
    a: "We have been serving Oklahoma City and surrounding areas for over nine years with a proven track record of quality work.",
  },
  {
    q: "What areas do you serve?",
    a: "We are based in Oklahoma City and serve all surrounding areas including Edmond, Norman, Moore, Midwest City, and more.",
  },
  {
    q: "Do you offer a warranty on your work?",
    a: "Yes, we stand behind our work with a comprehensive 1-year warranty on all completed projects.",
  },
];

export default function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section id="contact" style={{ background: "white" }}>
      <div className="container">
        <div
          className="contact-layout"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            marginBottom: "5rem",
            alignItems: "start",
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <span className="section-label">Contact Us</span>
            <h2 className="section-title">Get Your Free Quote Today</h2>
            <p style={{ color: "var(--text-light)", marginBottom: "2.5rem", lineHeight: 1.8 }}>
              Ready to start your project? Give us a call or send us a message and we'll
              get back to you within 24 hours.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {[
                { icon: MapPin, label: "Head Office", value: "Oklahoma City, OK", sub: "Serving all surrounding areas" },
                { icon: Phone, label: "Phone", value: "(405) 421-8512", sub: "Mon - Sat: 9am - 8pm", href: "tel:+14054218512" },
                { icon: Mail, label: "Email", value: "chavezservicesok@gmail.com", sub: "", href: "mailto:chavezservicesok@gmail.com" },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 8,
                      background: "rgba(201,54,54,0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <item.icon size={20} color="var(--accent)" />
                  </div>
                  <div>
                    <div style={{ fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px", color: "var(--text-light)", marginBottom: "0.1rem" }}>
                      {item.label}
                    </div>
                    {"href" in item && item.href ? (
                      <a href={item.href} style={{ color: "var(--accent)", textDecoration: "none", fontWeight: 600, fontSize: "0.95rem" }}>
                        {item.value}
                      </a>
                    ) : (
                      <div style={{ fontWeight: 600, color: "var(--text-dark)", fontSize: "0.95rem" }}>{item.value}</div>
                    )}
                    {item.sub && <div style={{ fontSize: "0.8rem", color: "var(--text-light)" }}>{item.sub}</div>}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            style={{
              background: "var(--bg-light)",
              borderRadius: "var(--radius-lg)",
              padding: "2.5rem",
              border: "1px solid var(--border)",
            }}
            onSubmit={(e) => e.preventDefault()}
          >
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--text-dark)", marginBottom: "0.5rem" }}>
              Send Us a Message
            </h3>
            <p style={{ fontSize: "0.875rem", color: "var(--text-light)", marginBottom: "1.5rem" }}>
              Tell us about your project and we'll provide a free quote.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {["Your Name *", "Your Email *", "Phone Number"].map((placeholder) => (
                <input
                  key={placeholder}
                  type={placeholder.includes("Email") ? "email" : placeholder.includes("Phone") ? "tel" : "text"}
                  placeholder={placeholder}
                  required={placeholder.includes("*")}
                  style={{
                    padding: "0.8rem 1rem",
                    borderRadius: 6,
                    border: "1px solid var(--border)",
                    fontSize: "0.9rem",
                    outline: "none",
                    transition: "border-color 0.2s",
                    fontFamily: "inherit",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                />
              ))}
              <textarea
                placeholder="Tell us about your project *"
                required
                rows={4}
                style={{
                  padding: "0.8rem 1rem",
                  borderRadius: 6,
                  border: "1px solid var(--border)",
                  fontSize: "0.9rem",
                  outline: "none",
                  resize: "vertical",
                  transition: "border-color 0.2s",
                  fontFamily: "inherit",
                }}
                onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
              />
              <button
                type="submit"
                className="btn btn-primary"
                style={{ justifyContent: "center", width: "100%", padding: "1rem" }}
              >
                Get a Free Quote <Send size={16} />
              </button>
            </div>
          </motion.form>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          style={{ maxWidth: 800, margin: "0 auto" }}
        >
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <span className="section-label">FAQ</span>
            <h2 className="section-title" style={{ fontSize: "2rem" }}>Frequently Asked Questions</h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {faqs.map((faq, i) => (
              <div
                key={i}
                style={{
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  background: "var(--bg-light)",
                }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{
                    width: "100%",
                    padding: "1.25rem 1.5rem",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "inherit",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    color: "var(--text-dark)",
                    textAlign: "left",
                  }}
                >
                  {faq.q}
                  <ChevronDown
                    size={18}
                    style={{
                      transition: "transform 0.2s",
                      transform: openFaq === i ? "rotate(180deg)" : "rotate(0)",
                      color: "var(--text-light)",
                      flexShrink: 0,
                    }}
                  />
                </button>
                {openFaq === i && (
                  <div style={{ padding: "0 1.5rem 1.25rem", color: "var(--text-light)", fontSize: "0.9rem", lineHeight: 1.7 }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) { .contact-layout { grid-template-columns: 1fr !important; gap: 2rem !important; } }
      `}</style>
    </section>
  );
}
