import clsx from "clsx";
import BioPic from "../../components/bio-pic/index";
import ProfileCtas from "../../components/profile-ctas/index";
import styles from "./About.module.css";

const skills = [
  "Agentic systems", "AI agents and multi-agent orchestration", "RAG", "GraphRAG", "BM25",
  "SQLite", "FTS5", "LLM Evaluation (golden sets)",
  "Model Context Protocol(MCP)", "AI guiardrails and human-in-the-loop", "LLM Ops",
  "AWS - AIDLC", "Software Factories", "GitHub Copilot Agents", "Claude", "Claude Designer", "Python", "FastAPI", "PostgreSQL", "Kbernetes", "AWS", "CI/CD", "Datadog", "Splunk", "Akamai", "Typescript/Javascript", "React", "Next.js", "Node.js", "Micro-frontends", "Design Systems", "WCAG 2.2"
];

const AboutPage = () => (
  <>
    <section className="s1" aria-labelledby="welcome-heading">
      <div className="main-container">
        <div className={clsx("intro-wrapper", styles.heroWrapper)}>
          <div className={styles.heroText}>
            <p className={styles.overline}>Software Engineer</p>
            <h1 id="welcome-heading">Vanessa Bautista</h1>
            <p className={styles.tagline}>
              User-focused by default, secure by design. AI Platform Engineer who builds developer infrastructure and safe, verifiable AI tooling that teams extend and rely upon across the software development lifecycle. AI Agentic systems, evals, architecture and platforms with 8 years experience shipping production software.  
            </p>
            <div className={styles.heroCtas}>
              <ProfileCtas />
            </div>
          </div>
          <div className={styles.heroPhoto}>
            <BioPic />
          </div>
        </div>
      </div>
    </section>

    <section className="s2" aria-labelledby="about-me-heading">
      <div className="main-container">
        <div className={styles.aboutContent}>
          <h2 id="about-me-heading">About</h2>
          <p>
            AI Platform Engineer who builds developer infrastructure and safe, verifiable AI tooling that teams extend and rely upon across the software development lifecycle. Built a 27-agent software factory that took a greenfield application to a real-user pilot more than three months ahead of schedule; core contributor to a support agent that reduced help-channel requests by 75%; built agent/skill systems that helped 12+ teams migrate to a new architecture 6 weeks faster per repo; and cleared four years of documentation debt in 3.5 days. Advisor to 5 teams on agent architecture, with 8 years of production delivery and 4 years on call.
          </p>
          <p>
            I'm a technical leader who takes end-to-end ownership of complex cross-stack initiatives — modernizing legacy architectures, stabilizing mission-critical systems, and building AI-powered automations that improve developer experience and business outcomes, while mentoring engineers and fostering technical leadership across teams.
          </p>
          <h3>Core Competencies</h3>
          <div className={styles.skillsGrid} aria-label="Technical skills">
            {skills.map((skill) => (
              <span key={skill} className={styles.skillTag}>{skill}</span>
            ))}
          </div>
          <h3>Let's Connect</h3>
          <div className={styles.resumeCta}>
            <ProfileCtas />
          </div>
        </div>
      </div>
    </section>
  </>
);

export default AboutPage;
