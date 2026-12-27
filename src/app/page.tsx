import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  ChartNoAxesCombined,
  Code2,
  Database,
  Download,
  PenTool,
} from "lucide-react";
import {
  capabilities,
  experiences,
  portfolio,
  projects,
  techIconMap,
} from "@/data/portfolio";
import {
  ExperienceList,
  PortfolioHeader,
  ProjectCard,
  TechStackInteractive,
} from "@/components/PortfolioInteractions";

const icons = {
  code: Code2,
  database: Database,
  design: PenTool,
  chart: ChartNoAxesCombined,
};

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <PortfolioHeader />
      <main id="main" tabIndex={-1}>
        <section
          className="hero container"
          id="top"
          aria-labelledby="hero-title"
        >
          <div className="hero-intro">
            <span>Engineering software. Understanding data.</span>
            <span>Based in {portfolio.location}</span>
          </div>
          <div className="hero-layout">
            <div className="hero-heading">
              <h1 id="hero-title">
                {portfolio.roleLines[0]}
                <br />
                {portfolio.roleLines[1]}
                <span className="hero-amp">&</span>
                <br />
                <span className="muted-heading">{portfolio.roleLines[2]}</span>
              </h1>
              <a className="text-link hero-work" href="#work">
                <span className="circle-icon">
                  <ArrowDown size={19} />
                </span>{" "}
                A selection of my work
              </a>
            </div>
            <div className="hero-profile">
              <div className="portrait-frame">
                <Image
                  src={portfolio.portrait}
                  alt="Nabeel Muhammad"
                  fill
                  priority
                  sizes="(min-width: 900px) 270px, 200px"
                  className="portrait"
                />
                <span className="portrait-caption">Hello, I’m Nabeel.</span>
              </div>
              <p>{portfolio.summary}</p>
              <a className="text-link" href={portfolio.cv} download>
                Download CV <Download size={16} />
              </a>
            </div>
          </div>
          <div className="skill-ribbon" aria-label="Core skills">
            {portfolio.skills.map((skill) => {
              const icon = techIconMap[skill];
              return (
                <span key={skill} className="skill-ribbon-item">
                  {icon && (
                    <Image
                      src={icon}
                      alt=""
                      width={18}
                      height={18}
                      className="skill-ribbon-icon"
                    />
                  )}
                  <span>{skill}</span>
                </span>
              );
            })}
          </div>
        </section>
        <section
          id="about"
          className="container section about"
          aria-labelledby="about-title"
        >
          <div className="section-heading">
            <div>
              <span className="section-label">A little about me</span>
              <h2 id="about-title">
                Software engineering.
                <br />
                <span className="muted-heading">Data science.</span>
              </h2>
            </div>
            <p>{portfolio.bio}</p>
          </div>
          <div className="overview-grid">
            {projects[0] && (
              <a
                className="featured-media"
                href={projects[0].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${projects[0].title} (opens in a new tab)`}
              >
                <div className="featured-image">
                  <Image
                    src={projects[0].image}
                    alt={`${projects[0].title} website preview`}
                    fill
                    sizes="(min-width: 900px) 750px, 90vw"
                  />
                </div>
                <div className="featured-caption">
                  <div>
                    <span>Design to working product</span>
                    <strong>{projects[0].title}</strong>
                  </div>
                  <span className="circle-icon">
                    <ArrowUpRight size={24} />
                  </span>
                </div>
              </a>
            )}
            <div className="metrics">
              <div>
                <span className="metric-number">0{projects.length}</span>
                <h3>Selected projects</h3>
                <p>
                  Web applications, data pipelines,
                  <br />
                  and models built to run.
                </p>
              </div>
              <div>
                <span className="metric-number">0{experiences.length}</span>
                <h3>Roles along the way</h3>
                <p>
                  Across engineering, data science,
                  <br />
                  teaching, and community.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section
          id="expertise"
          className="container section expertise"
          aria-labelledby="expertise-title"
        >
          <div className="expertise-intro">
            <span className="section-label">What I bring</span>
            <h2 id="expertise-title">
              From the
              <br />
              product layer
              <br />
              <span className="muted-heading">to the model.</span>
            </h2>
            <p>
              Full-stack engineering and data science, applied to real problems.
            </p>
            <a className="button button-light" href="#work">
              See the work
            </a>
          </div>
          <div className="capabilities">
            {capabilities.map((item) => {
              const Icon = icons[item.icon as keyof typeof icons];
              return (
                <article
                  className={`capability ${item.featured ? "capability-featured" : ""}`}
                  key={item.title}
                >
                  <Icon size={25} strokeWidth={1.5} aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="capability-tools">{item.tools}</span>
                </article>
              );
            })}
          </div>
        </section>
        <section
          id="tech-stack"
          className="container section tech-stack-section"
          aria-labelledby="tech-stack-title"
        >
          <div className="section-heading">
            <div>
              <span className="section-label">Tools & Technologies</span>
              <h2 id="tech-stack-title">
                Languages, frameworks
                <br />
                <span className="muted-heading">& modern tooling.</span>
              </h2>
            </div>
            <p>
              The ecosystem I use to design, build, and deliver scalable digital products and data-driven systems.
            </p>
          </div>
          <TechStackInteractive />
        </section>
        <section
          id="experience"
          className="experience-band section"
          aria-labelledby="experience-title"
        >
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="section-label">The journey so far</span>
                <h2 id="experience-title">
                  Different roles.
                  <br />
                  <span className="muted-heading">One curious mind.</span>
                </h2>
              </div>
              <p>
                Building, learning, and sharing what I know.
                <br />A few chapters in my ongoing journey.
              </p>
            </div>
            <ExperienceList />
          </div>
        </section>
        <section
          id="work"
          className="container section work"
          aria-labelledby="work-title"
        >
          <div className="section-heading">
            <div>
              <span className="section-label">Selected work</span>
              <h2 id="work-title">
                Ideas, made real<span className="accent-text">.</span>
              </h2>
            </div>
            <p>
              A collection of websites and applications.
              <br />
              Designed with care. Built to be used.
            </p>
          </div>
          <div className="project-grid">
            {projects.length === 0 ? (
              <p>
                Project details are being updated.{" "}
                <a className="text-link" href={`mailto:${portfolio.email}`}>
                  Email me for work samples.
                </a>
              </p>
            ) : (
              projects.map((project, index) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  index={index}
                />
              ))
            )}
          </div>
        </section>
        <section className="approach-band" aria-labelledby="approach-title">
          <div className="container approach">
            <span className="section-label">How I approach my work</span>
            <span className="quote-mark" aria-hidden="true">
              “
            </span>
            <h2 id="approach-title">{portfolio.approach}</h2>
            <p>{portfolio.approachBody}</p>
            <div className="signature">
              <Image src={portfolio.portrait} alt="" width={44} height={44} />
              <div>
                <strong>{portfolio.name}</strong>
                <span>Engineering-driven. Data-informed.</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer id="contact" className="footer">
        <div className="container">
          <div className="footer-cta">
            <div>
              <span className="section-label">Have something in mind?</span>
              <h2>
                Let’s connect
                <br />
                <span className="muted-heading">there.</span>
              </h2>
            </div>
            <a
              className="button button-accent"
              href={`mailto:${portfolio.email}`}
            >
              <span className="cta-arrow">
                <ArrowUpRight size={24} />
              </span>
              Let’s talk
            </a>
          </div>
          <div className="footer-details">
            <div className="footer-brand">
              <a className="wordmark" href="#top">
                <span className="wordmark-logo">
                  <Image
                    src="/images/LOGO.png"
                    alt="Nabeel logo"
                    width={34}
                    height={34}
                    className="wordmark-avatar"
                  />
                </span>
                <span className="wordmark-text">
                  nabeel<span className="accent-dot">.</span>
                </span>
              </a>
              <p>
                Software engineering.
                <br />
                Data science.
              </p>
            </div>
            <div>
              <h3>Find your way</h3>
              <nav aria-label="Footer">
                {portfolio.navigation.map((link) => (
                  <a key={link.label} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
            <div>
              <h3>Elsewhere</h3>
              <nav aria-label="Social links">
                {portfolio.socials.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                    <ArrowUpRight size={13} />
                  </a>
                ))}
              </nav>
            </div>
            <div className="footer-email">
              <h3>Say hello</h3>
              <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
              <p>{portfolio.location}</p>
              <a href={portfolio.cv} download>
                Download résumé <Download size={14} />
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {portfolio.name}
            </span>
            <span>Built with Next.js. Data and all.</span>
            <a href="#top">
              Back to top <ArrowDown size={14} className="rotate-180" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
