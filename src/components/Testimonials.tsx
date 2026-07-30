import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sybil Kang",
    text: "We are very pleased with the workmanship and customer service of Chavez Services. They were easy to contact and responsive and showed up on time to do the work each day and completed the work timely.",
    rating: 5,
  },
  {
    name: "Luke Carder",
    text: "Chavez Services does so much work for my renovation company! Very professional and does quality work in a timely manner. They always show up on time for everything. I trust them with a majority of the renovation work on a 98-year-old home.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section style={{ background: "white" }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <span className="section-label">Testimonials</span>
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Over 29 five-star reviews and climbing. We let our work speak for itself.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(420px, 1fr))",
            gap: "2rem",
            maxWidth: 920,
            margin: "0 auto",
          }}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.12 }}
              style={{
                padding: "2rem",
                borderRadius: "var(--radius-lg)",
                background: "var(--bg-light)",
                border: "1px solid var(--border)",
                position: "relative",
              }}
            >
              <Quote
                size={28}
                color="rgba(201,54,54,0.12)"
                style={{ position: "absolute", top: "1.5rem", right: "1.5rem" }}
              />
              <div style={{ display: "flex", gap: "0.2rem", marginBottom: "1rem" }}>
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} color="#f6ad55" fill="#f6ad55" />
                ))}
              </div>
              <p
                style={{
                  color: "var(--text-body)",
                  fontSize: "0.925rem",
                  lineHeight: 1.8,
                  marginBottom: "1.5rem",
                  fontStyle: "italic",
                }}
              >
                "{t.text}"
              </p>
              <div style={{ fontWeight: 600, color: "var(--text-dark)", fontSize: "0.95rem" }}>
                {t.name}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          style={{
            textAlign: "center",
            marginTop: "3rem",
            padding: "2rem",
            background: "var(--bg-light)",
            borderRadius: "var(--radius-lg)",
            border: "1px solid var(--border)",
            maxWidth: 600,
            margin: "3rem auto 0",
          }}
        >
          <div style={{ display: "flex", justifyContent: "center", gap: "0.25rem", marginBottom: "0.5rem" }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={18} color="#f6ad55" fill="#f6ad55" />
            ))}
          </div>
          <div style={{ fontWeight: 700, color: "var(--text-dark)", fontSize: "1.1rem" }}>
            29+ Five-Star Reviews
          </div>
          <div style={{ fontSize: "0.85rem", color: "var(--text-light)" }}>
            Rated excellent on Google
          </div>
        </motion.div>
      </div>
    </section>
  );
}
