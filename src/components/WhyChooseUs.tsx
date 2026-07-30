import { motion } from "framer-motion";
import { Shield, Award, Users, Clock, Zap, BadgeCheck } from "lucide-react";

const reasons = [
  { icon: Award, title: "Quality Material", description: "Exceptional performance guaranteed with premium quality materials sourced from trusted suppliers." },
  { icon: BadgeCheck, title: "Accredited Company", description: "Recognized as accredited by industry standards with full licensing and insurance." },
  { icon: Users, title: "Trained Workers", description: "Professionally trained and exceptionally skilled workforce dedicated to your project." },
  { icon: Clock, title: "On-Time Delivery", description: "Tailored scheduling to accommodate your requirements and deadlines." },
  { icon: Zap, title: "Quick Response", description: "Prompt and reliable responses assured within 24 hours of your inquiry." },
  { icon: Shield, title: "1 Year Warranty", description: "Peace of mind with our comprehensive warranty on all work performed." },
];

export default function WhyChooseUs() {
  return (
    <section style={{ background: "var(--bg-dark)" }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          style={{ marginBottom: "4rem" }}
        >
          <span className="section-label" style={{ color: "var(--accent)" }}>Why Choose Us</span>
          <h2 className="section-title" style={{ color: "white" }}>Built on Trust, Delivered with Quality</h2>
          <p className="section-subtitle" style={{ color: "rgba(255,255,255,0.5)" }}>
            Six reasons why Oklahoma property owners trust Chavez Services for their construction needs.
          </p>
        </motion.div>

        <div
          className="reasons-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.5rem",
          }}
        >
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.08 }}
              style={{
                padding: "2rem",
                borderRadius: "var(--radius-lg)",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                transition: "all 0.25s",
              }}
              whileHover={{
                y: -4,
                background: "rgba(255,255,255,0.06)",
                borderColor: "rgba(201,54,54,0.3)",
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 8,
                  background: "rgba(201,54,54,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1rem",
                }}
              >
                <reason.icon size={22} color="var(--accent)" />
              </div>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "white", marginBottom: "0.5rem" }}>
                {reason.title}
              </h3>
              <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.9rem", lineHeight: 1.7 }}>
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .reasons-grid { grid-template-columns: 1fr !important; } }
        @media (min-width: 769px) and (max-width: 1024px) { .reasons-grid { grid-template-columns: repeat(2, 1fr) !important; } }
      `}</style>
    </section>
  );
}
