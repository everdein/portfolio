import { SiteNavigation } from "./SiteNavigation";
import Image from "next/image";
import { ExternalLink } from "./ExternalLink";
import "./selected-work.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const resumeHref = `${basePath}/resume/`;

export default function Home() {
  return (
    <div className="selected-home" id="top">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header">
        <SiteNavigation page="home" />
      </header>
      <main id="main-content">
        <section className="intro" aria-labelledby="page-title">
          <div>
            <p className="role">Senior Software Engineer</p>
            <h1 id="page-title">Matthew Clark</h1>
          </div>
          <Image
            src={`${basePath}/images/matthew-clark-headshot.jpg`}
            alt="Matthew Clark wearing a light blue shirt against a softly blurred neutral background"
            width={1254}
            height={1254}
            priority
          />
          <div>
            <p>
              I design the parts of a system that several applications need. At
              PBK, I built a shared data platform in Microsoft Fabric. At State
              Farm, I led frontend architecture for two life insurance
              applications.
            </p>
            <div className="links">
              <a className="primary" href={`${basePath}/work/enterprise-data/`}>
                Read the Fabric case study
              </a>
              <a href={resumeHref}>Résumé</a>
            </div>
          </div>
        </section>
        <section id="professional" aria-labelledby="professional-heading">
          <h2 id="professional-heading">Experience</h2>
          <article className="job" id="pbk-experience">
            <div>
              <h3 id="pbk-heading">PBK</h3>
              <small>Senior Software Engineer</small>
              <span className="date">Sep 2026 – Present</span>
            </div>
            <div id="approach">
              <h4>Giving applications a common view of the data</h4>
              <p>
                Two applications can disagree about what counts as a duplicate.
                At PBK, I put the rules for cleaning records in a shared
                workspace so each application can start with the same data.
              </p>
              <p>
                I built the initial architecture independently, connecting
                multiple business systems through APIs and ODBC. I kept two
                histories so engineers can see both what arrived and what was
                available to applications.
              </p>
              <details>
                <summary>What if the source changes before a retry?</summary>
                <p>
                  Imagine a load stops halfway through on Monday. By Tuesday,
                  someone has corrected the source records. Fetching them again
                  would answer a different question. I kept the original inputs
                  in Bronze so an engineer can repeat Monday’s transformation,
                  reconcile the counts and update existing records without
                  adding a second copy.
                </p>
                <a href={`${basePath}/work/enterprise-data/#operations`}>
                  See the recovery design
                </a>
              </details>
            </div>
          </article>
          <article className="job" id="state-farm-experience">
            <div>
              <h3 id="state-farm-heading">State Farm</h3>
              <small>Lead Software Engineer</small>
              <span className="date">Sep 2023 – Sep 2026</span>
              <small>Software Engineer</small>
              <span className="date">Jun 2021 – Sep 2023</span>
            </div>
            <div>
              <h4>Replacing a framework while features kept shipping</h4>
              <p>
                I owned frontend architecture for two customer-facing
                applications and led the move to State Farm’s design system. Our
                six-engineer team had to keep delivering features throughout the
                migration.
              </p>
              <p>
                I built a library of roughly 40 shared modules so we could reuse
                state management and application logic. Other engineers went on
                to extend those patterns independently.
              </p>
              <details>
                <summary>How I helped engineers take ownership</summary>
                <p>
                  I paired with teammates, mentored one engineer directly and
                  wrote a guide that covered everything from setting up the
                  applications to troubleshooting them on call. I also put
                  browser and accessibility checks into our delivery pipeline so
                  engineers could catch regressions during development.
                </p>
              </details>
              <details>
                <summary>What stayed out of the production images?</summary>
                <p>
                  Both applications needed tools to build the frontend that they
                  didn’t need to serve it. I separated those steps in Docker and
                  packaged the runtime with nginx, keeping more than 600 MB of
                  build dependencies out of the final images across the two
                  applications.
                </p>
              </details>
            </div>
          </article>
        </section>
        <section id="projects" aria-labelledby="projects-heading">
          <h2 id="projects-heading">Independent projects</h2>
          <div className="work">
            <article>
              <Image
                src={`${basePath}/images/pay-period-planner-overview.png`}
                alt="Pay Period Planner household dashboard"
                width={1440}
                height={1358}
              />
              <small>Local app · React &amp; Spring Boot</small>
              <h3>Pay Period Planner</h3>
              <p>
                How much can you spend before payday once the bills are covered?
                I built a planner that puts income, debt payments and savings on
                the same timeline.
              </p>
              <p>
                If you edit the plan in two tabs, saving an older copy could
                erase a newer change. The planner blocks that save and keeps
                your draft visible.
              </p>
              <div
                className="links"
                role="group"
                aria-label="Pay Period Planner links"
              >
                <a href={`${basePath}/work/pay-period-planner/`}>
                  How saves work
                </a>
                <ExternalLink href="https://github.com/everdein/pay-period-planner">
                  Planner source
                </ExternalLink>
              </div>
            </article>
            <article>
              <Image
                src={`${basePath}/images/dsa-dojo-lesson.png`}
                alt="DSA Dojo algorithm studio"
                width={1240}
                height={1285}
              />
              <small>Live app · 55 lessons across 20 topics</small>
              <h3>DSA Dojo</h3>
              <p>
                Try finding the largest number in a list. Before the next
                comparison, predict which value the algorithm will keep. If you
                get it wrong, rewind one step and see why.
              </p>
              <p>
                I built a player that moves the code highlight, diagram and
                explanation together, even when you go backward.
              </p>
              <div className="links" role="group" aria-label="DSA Dojo links">
                <ExternalLink href="https://everdein.github.io/dsa-dojo/studio/#lesson=arrays%2Ffind-largest">
                  Try the lesson
                </ExternalLink>
                <a href={`${basePath}/work/dsa-dojo/`}>Read about playback</a>
                <ExternalLink href="https://github.com/everdein/dsa-dojo">
                  Dojo source
                </ExternalLink>
              </div>
            </article>
          </div>
        </section>
        <section id="contact" aria-labelledby="contact-heading">
          <h2 id="contact-heading">
            <span id="about">Compare notes</span>
          </h2>
          <p>
            I’m especially interested in how teams decide what to share across
            applications and what to keep separate. If you’re working through
            that decision, I’d enjoy hearing about it.
          </p>
          <div className="links">
            <a href="mailto:everdein@gmail.com">Email Matthew</a>
            <ExternalLink href="https://www.linkedin.com/in/everdein/">
              LinkedIn
            </ExternalLink>
            <ExternalLink href="https://github.com/everdein">
              GitHub
            </ExternalLink>
            <a href={resumeHref}>Résumé</a>
          </div>
        </section>
        <footer>
          <span>Matthew Clark / Engineering portfolio</span>
          <div className="footer-links">
            <ExternalLink href="https://www.goodreads.com/everdein">
              Goodreads
            </ExternalLink>
            <a href="#top">Back to top</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
