import { capabilities, portfolio } from "@/data/portfolio";
import { CapabilityArt, type Drawing } from "@/components/CapabilityArt";
import { ClusterPlot } from "@/components/ClusterPlot";
import { ContactForm } from "@/components/ContactForm";
import { FooterField } from "@/components/FooterField";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { PortfolioHeader } from "@/components/PortfolioInteractions";
import { ProjectSpines } from "@/components/ProjectSpines";
import { RoleRows } from "@/components/RoleRows";
import { SkillLine } from "@/components/SkillLine";
import { TechFields } from "@/components/TechFields";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <PortfolioHeader />
      <main id="main" tabIndex={-1}>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <Hero />
          <div className="container">
            <SkillLine />
          </div>
        </section>
        <section id="about" className="section" aria-labelledby="about-title">
          <div className="container role-intro">
            <h2 id="about-title">
              Hi, I’m {portfolio.firstName}.{" "}
              <span className="muted-heading">A few things at once.</span>
            </h2>
          </div>
          <RoleRows />
        </section>
        <section
          id="experience"
          className="experience-band section"
          aria-labelledby="experience-title"
        >
          <div className="container">
            <div className="section-heading">
              <div>
                <h2 id="experience-title">
                  Different roles.
                  <br />
                  <span className="muted-heading">One curious mind.</span>
                </h2>
              </div>
              <p>
                Working in data science, teaching big data, databases, and
                statistics, and shipping web and mobile software.
              </p>
            </div>
            <Journey />
          </div>
        </section>
        <section
          id="work"
          className="container section work"
          aria-labelledby="work-title"
        >
          <div className="section-heading">
            <div>
              <h2 id="work-title">
                Ideas, made real<span className="accent-text">.</span>
              </h2>
            </div>
            <p>
              The engineering side of my work: websites and applications,
              designed with care and built to be used.
            </p>
          </div>
          <ProjectSpines />
        </section>
        <section
          id="expertise"
          className="container section expertise"
          aria-labelledby="expertise-title"
        >
          <div className="section-heading">
            <h2 id="expertise-title">
              From raw data
              <br />
              to the model
              <br />
              <span className="muted-heading">to the product.</span>
            </h2>
            <div className="expertise-intro">
              <p>
                Data science and full-stack engineering, applied to real
                problems.
              </p>
              <a className="button button-light" href="#experience">
                See the work
              </a>
            </div>
          </div>
          {capabilities
            .filter((item) => item.featured)
            .map((item) => (
              <article className="model-panel" key={item.title}>
                <div className="model-text">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="capability-tools">{item.tools}</span>
                </div>
                <ClusterPlot />
              </article>
            ))}
          <div className="capabilities">
            {capabilities
              .filter((item) => !item.featured)
              .map((item) => (
                <article className="capability" key={item.title}>
                  <CapabilityArt name={item.icon as Drawing} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="capability-tools">{item.tools}</span>
                </article>
              ))}
          </div>
        </section>
        <section
          id="tech-stack"
          className="container section tech-stack-section"
          aria-labelledby="tech-stack-title"
        >
          <div className="section-heading">
            <div>
              <h2 id="tech-stack-title">
                Tools for the analysis,
                <br />
                <span className="muted-heading">and for the build.</span>
              </h2>
            </div>
            <p>
              What I use to explore data, train models, and build the software that
              puts them to work.
            </p>
          </div>
          <TechFields />
        </section>
      </main>
      <footer id="contact">
        <div className="footer-curtain">
        <div className="contact-stage">
          <div className="container footer-cta">
            <div>
              <h2>
                Have something
                <br />
                <span className="muted-heading">in mind?</span>
              </h2>
              <p>
                Write to me here, or email{" "}
                <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a>.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
        </div>
        <FooterField />
      </footer>
    </>
  );
}
