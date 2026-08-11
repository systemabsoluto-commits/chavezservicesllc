import { motion } from "framer-motion";

// Replace these with your own project images
// Suggested: upload to /public/projects/ folder in this project
const projects = [
  {
    title: "Concrete Driveway Installation",
    category: "Concrete",
    image: "/projects/concrete-driveway.jpg",
  },
  {
    title: "Concrete Patio",
    category: "Concrete",
    image: "/projects/concrete-patio.jpg",
  },
  {
    title: "Bath Remodeling",
    category: "Remodeling",
    image: "/projects/bath-remodel-1.jpg",
  },
  {
    title: "House Remodeling",
    category: "Remodeling",
    image: "/projects/house-remodel-1.jpg",
  },
  {
    title: "Residential Fence Installation",
    category: "Fence",
    image: "/projects/fence.jpg",
  },
  {
    title: "Commercial Project",
    category: "Commercial",
    image: "/projects/commercial.jpg",
  },
  {
    title: "Tree Trimming & Removal",
    category: "Tree Services",
    image: "/projects/tree-1.jpg",
  },
  {
    title: "Interior Laundry Renovation",
    category: "Remodeling",
    image: "/projects/laundry.jpg",
  },
];

export default function Projects() {
  return (
    <section id="projects" style={{ background: "var(--bg-light)" }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          style={{ marginBottom: "3rem" }}
        >
          <span className="section-label">Our Projects</span>
          <h2 className="section-title">Recent Work</h2>
          <p className="section-subtitle">
            A selection of projects showcasing our craftsmanship across Oklahoma City.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.5rem",
          }}
          className="projects-grid"
        >
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.06 }}
              style={{
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                position: "relative",
                aspectRatio: "4/3",
                cursor: "pointer",
              }}
              whileHover={{ y: -4 }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  background: `url('${project.image}') center/cover no-repeat`,
                  transition: "transform 0.5s",
                }}
                className="project-image"
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(46,63,82,0.85) 0%, transparent 60%)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  padding: "1.5rem",
                }}
              >
                <span
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "1.5px",
                    color: "var(--accent)",
                    marginBottom: "0.25rem",
                  }}
                >
                  {project.category}
                </span>
                <h3
                  style={{
                    fontSize: "1rem",
                    fontWeight: 600,
                    color: "white",
                    margin: 0,
                  }}
                >
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .project-image:hover { transform: scale(1.08); }
        @media (max-width: 768px) { .projects-grid { grid-template-columns: 1fr !important; } }
        @media (min-width: 769px) and (max-width: 1024px) { .projects-grid { grid-template-columns: repeat(2, 1fr) !important; } }
      `}</style>
    </section>
  );
}
