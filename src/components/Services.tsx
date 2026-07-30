import { motion } from "framer-motion";
import { ChevronRight, HardHat, PaintBucket, Fence, Wrench, Building2, TreePine } from "lucide-react";

const services = [
  {
    icon: HardHat,
    title: "Concrete Services",
    items: [
      "Driveway Installation & Repair",
      "Sidewalk & Walkway Installation",
      "Concrete Patios",
      "House Foundations",
      "Steps & Concrete Walls",
    ],
    color: "#1b3a5c",
  },
  {
    icon: PaintBucket,
    title: "Painting Services",
    items: [
      "Exterior & Interior Painting",
      "Cabinet Painting",
      "Drywall Installation & Repair",
      "Pressure Washing",
      "Siding Painting",
    ],
    color: "#2a5298",
  },
  {
    icon: Fence,
    title: "Fence Services",
    items: [
      "Fence Installation & Repair",
      "Fence Painting",
      "Metal Fencing & Gates",
    ],
    color: "#c93636",
  },
  {
    icon: Wrench,
    title: "Welding Services",
    items: [
      "Custom Furniture",
      "Driveway Gates",
      "Fire Pits & BBQ Grills",
      "Portable Welding & Repairs",
      "Metal Fabrication",
    ],
    color: "#2d6a4f",
  },
  {
    icon: Building2,
    title: "Construction Services",
    items: [
      "Framing Services",
      "Foundation Installation & Repair",
      "Home Additions",
    ],
    color: "#7c3aed",
  },
  {
    icon: TreePine,
    title: "Tree Services",
    items: [
      "Tree Trimming",
      "Tree Removal",
      "Tree Topping",
      "Tree Pruning",
    ],
    color: "#059669",
  },
];

export default function Services() {
  return (
    <section id="services" style={{ background: "var(--bg-light)" }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          style={{ marginBottom: "4rem" }}
        >
          <span className="section-label">Our Services</span>
          <h2 className="section-title">
            Full-Service General Contracting
          </h2>
          <p className="section-subtitle">
            From ground-up construction to finishing touches, we handle every
            phase of your project with quality craftsmanship.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.08 }}
              style={{
                background: "white",
                borderRadius: "var(--radius-lg)",
                padding: "2rem",
                border: "1px solid var(--border)",
                transition: "all 0.25s",
              }}
              whileHover={{
                y: -4,
                boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
                borderColor: service.color,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 8,
                  background: `${service.color}0d`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1.25rem",
                }}
              >
                <service.icon size={24} color={service.color} />
              </div>

              <h3
                style={{
                  fontSize: "1.15rem",
                  fontWeight: 700,
                  color: "var(--text-dark)",
                  marginBottom: "1rem",
                }}
              >
                {`0${i + 1}`.slice(-2)}. {service.title}
              </h3>

              <ul style={{ listStyle: "none" }}>
                {service.items.map((item) => (
                  <li
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontSize: "0.875rem",
                      color: "var(--text-light)",
                      padding: "0.3rem 0",
                      borderBottom: "1px solid rgba(0,0,0,0.04)",
                    }}
                  >
                    <ChevronRight size={13} color={service.color} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
