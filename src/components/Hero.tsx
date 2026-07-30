import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "92vh",
        background: "var(--bg-dark)",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `
            linear-gradient(135deg, rgba(15,36,64,0.92) 0%, rgba(15,36,64,0.7) 50%, rgba(15,36,64,0.85) 100%),
            url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80')
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: 120,
          background: "linear-gradient(to top, var(--bg-white), transparent)",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1, paddingTop: "5rem" }}>
        <div style={{ maxWidth: 720 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.375rem 1rem",
                borderRadius: 4,
                background: "rgba(201,54,54,0.12)",
                color: "var(--accent)",
                fontSize: "0.8rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                marginBottom: "1.5rem",
                border: "1px solid rgba(201,54,54,0.2)",
              }}
            >
              <CheckCircle size={14} />
              Licensed & Insured in Oklahoma
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{
              fontSize: "clamp(2.5rem, 5.5vw, 4.25rem)",
              fontWeight: 800,
              color: "white",
              lineHeight: 1.08,
              marginBottom: "1.5rem",
              letterSpacing: "-0.02em",
            }}
          >
            General Contractor You Can{" "}
            <span style={{ color: "var(--accent)" }}>Trust</span> in
            Oklahoma City
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              fontSize: "1.15rem",
              color: "rgba(255,255,255,0.6)",
              maxWidth: 560,
              marginBottom: "2.5rem",
              lineHeight: 1.8,
            }}
          >
            From concrete foundations to custom welding, Chavez Services delivers
            exceptional craftsmanship across Oklahoma City. Over 15 years of
            proven experience, 2,500+ projects completed.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
          >
            <a href="#contact" className="btn btn-primary" style={{ padding: "1rem 2.25rem" }}>
              Get a Free Quote <ArrowRight size={18} />
            </a>
            <a href="#services" className="btn btn-white" style={{ padding: "1rem 2.25rem" }}>
              View Our Services
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            style={{
              display: "flex",
              gap: "2.5rem",
              marginTop: "3.5rem",
              flexWrap: "wrap",
            }}
          >
            {[
              { value: "15+", label: "Years Experience" },
              { value: "2,500+", label: "Projects Completed" },
              { value: "1,500+", label: "Happy Clients" },
            ].map((item) => (
              <div key={item.label}>
                <div style={{ fontSize: "1.75rem", fontWeight: 800, color: "white", lineHeight: 1 }}>
                  {item.value}
                </div>
                <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)", marginTop: "0.25rem" }}>
                  {item.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
