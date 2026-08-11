import { motion } from "framer-motion";
import { Shield, Users, HardHat, Award } from "lucide-react";

const stats = [
  { icon: Award, value: "15+", label: "Years in Business" },
  { icon: Users, value: "1,500+", label: "Happy Clients" },
  { icon: HardHat, value: "2,500+", label: "Projects Completed" },
  { icon: Shield, value: "150+", label: "Trained Staff" },
];

export default function About() {
  return (
    <section id="about" style={{ background: "white" }}>
      <div className="container">
        <div
          className="about-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "5rem",
            alignItems: "center",
            marginBottom: "5rem",
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <span className="section-label">About Us</span>
            <h2 className="section-title">
              Professional General Contractors in Oklahoma City
            </h2>
            <p style={{ color: "var(--text-body)", fontSize: "1rem", lineHeight: 1.8, marginBottom: "1.25rem" }}>
              With over seven years of experience, Chavez Services offers an extensive
              range of construction services to make your property stand out. Our
              skilled crew takes full responsibility for every project, ensuring your
              complete satisfaction.
            </p>
            <p style={{ color: "var(--text-body)", fontSize: "1rem", lineHeight: 1.8, marginBottom: "2rem" }}>
              We are a licensed and insured construction company dedicated to providing
              personalized attention and exceptional results across concrete, painting,
              welding, and more.
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                marginBottom: "2rem",
              }}
            >
              {["Licensed & Insured", "Certified Company", "1 Year Warranty on All Work"].map(
                (item) => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: "0.75rem", fontSize: "0.925rem", fontWeight: 500 }}>
                    <div
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        background: "rgba(35,78,53,0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4L3.5 6.5L9 1" stroke="#234e35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    {item}
                  </div>
                )
              )}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1.25rem",
                padding: "1.25rem 1.5rem",
                background: "var(--bg-light)",
                borderRadius: "var(--radius-lg)",
                borderLeft: "4px solid var(--accent)",
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "var(--accent)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontWeight: 700,
                  fontSize: "1.125rem",
                  flexShrink: 0,
                }}
              >
                GC
              </div>
              <div>
                <div style={{ fontWeight: 700, color: "var(--text-dark)", fontSize: "1rem" }}>
                  German Chavez
                </div>
                <div style={{ fontSize: "0.85rem", color: "var(--text-light)" }}>
                  Founder & Lead Contractor
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
            }}
          >
            <div
              style={{
                gridColumn: "span 2",
                aspectRatio: "16/9",
                borderRadius: "var(--radius-lg)",
                background: "url('/projects/founder.jpg') center/cover no-repeat",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "1.5rem",
                  background: "linear-gradient(to top, rgba(35,49,63,0.7), transparent)",
                }}
              >
                <div style={{ color: "white", fontWeight: 700, fontSize: "1rem" }}>
                  German Chavez, Founder
                </div>
              </div>
            </div>
            <div
              style={{
                aspectRatio: "1",
                borderRadius: "var(--radius-lg)",
                background: "url('/projects/concrete-patio.jpg') center/cover no-repeat",
              }}
            />
            <div
              style={{
                aspectRatio: "1",
                borderRadius: "var(--radius-lg)",
                background: "url('/projects/house-remodel-2.jpg') center/cover no-repeat",
                marginTop: "2rem",
              }}
            />
            <div
              style={{
                aspectRatio: "1",
                borderRadius: "var(--radius-lg)",
                background: "url('/projects/concrete-walkway.jpg') center/cover no-repeat",
                marginBottom: "2rem",
              }}
            />
            <div
              style={{
                aspectRatio: "1",
                borderRadius: "var(--radius-lg)",
                background: "url('/projects/bath-remodel-2.jpg') center/cover no-repeat",
              }}
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="stats-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "1.5rem",
          }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              style={{
                background: "var(--bg-light)",
                borderRadius: "var(--radius-lg)",
                padding: "2rem",
                textAlign: "center",
                border: "1px solid var(--border)",
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 8,
                  background: "rgba(35,78,53,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 0.75rem",
                }}
              >
                <stat.icon size={22} color="var(--accent)" />
              </div>
              <div style={{ fontSize: "2rem", fontWeight: 800, color: "var(--primary-dark)" }}>
                {stat.value}
              </div>
              <div style={{ fontSize: "0.85rem", color: "var(--text-light)", fontWeight: 500 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}


