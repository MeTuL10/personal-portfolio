import { motion } from "framer-motion";
import { projects } from "../data.js";
import FadeContent from "../reactbits/FadeContent.jsx";
import BlurText from "../reactbits/BlurText.jsx";
import styles from "../styles/Projects.module.css";

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 36, scale: 0.97 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
};

function ProjectCard({ project, index }) {
  const actions = [
    { href: project.github?.trim(), label: "GitHub", icon: "fa-brands fa-github" },
    { href: project.paper?.trim(), label: "Read paper", icon: "fa-regular fa-file-lines" },
  ].filter((action) => action.href);

  return (
    <motion.article
      className={styles.card}
      variants={CARD_VARIANTS}
      custom={index}
    >
      <div className={styles.mediaBackdrop} aria-hidden="true">
        <img src={project.image} alt="" className={styles.img} />
        <div className={styles.mediaGrid} />
        <div className={styles.mediaFade} />
      </div>

      <div className={styles.cardTab}>
        <span className={styles.cardTabId}>
          ID-{String(project.id).padStart(2, "0")}
        </span>
      </div>

      <div className={styles.cardBody}>
        <div className={styles.cardTop}>
          <span className={styles.passLabel}>PROJECT ACCESS</span>
          <h3 className={styles.cardTitle}>{project.title}</h3>
          <div className={styles.tags}>
            {project.tags.map((tag) => (
              <motion.span
                key={tag}
                className={styles.tag}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </div>
        <p className={styles.cardDesc}>{project.description}</p>
      </div>
      {actions.length > 0 && (
        <div className={styles.cardFooter}>
          <div className={styles.projectActions}>
            {actions.map((action) => (
              <motion.a
                key={action.label}
                href={action.href}
                target="_blank"
                rel="noreferrer"
                className={styles.projectLink}
                aria-label={`${action.label}: ${project.title}`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <i className={action.icon} aria-hidden="true" />
                <span>{action.label}</span>
              </motion.a>
            ))}
          </div>
        </div>
      )}
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section className={styles.projects} id="projects">
      <FadeContent blur delay={0} duration={0.6}>
        <div className={styles.projectsHeader}>
          <span className={styles.projectsEyebrow}>- what I've built</span>
          <BlurText
            text="My Projects"
            as="h2"
            animateBy="words"
            delay={80}
            duration={0.65}
            className={styles.projectsTitle}
          />
        </div>
      </FadeContent>

      <motion.div
        className={styles.grid}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </motion.div>
    </section>
  );
}
