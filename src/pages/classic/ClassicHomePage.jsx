import React from "react";
import { Link } from "react-router-dom";
import { data } from "../../data/data.js";
import { jobs } from "../../data/site.js";
import CV from "../../assets/front_end_resume.pdf";
import { SOCIAL_LINKS } from "../../components/SocialLinks.jsx";
import CaseStudyCard from "../../components/classic/CaseStudyCard.jsx";
import ClassicSkills from "../../components/classic/ClassicSkills.jsx";
import { HOME_TITLE, useTitle } from "./hooks.js";

const ClassicHomePage = () => {
  useTitle(HOME_TITLE);

  return (
    <>
      <section className="px-6 pb-16 pt-10 sm:px-8 md:pb-20 md:pt-16">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-[3.4rem] sm:text-7xl lg:text-8xl">Aaron Bryant</h1>
          <p className="mt-5 max-w-2xl text-2xl">
            I’m a front{"\u2011"}end and Drupal developer. I work at Touchstone Energy
            Cooperative, and I build my own apps.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="btn-primary">
              See my work
            </a>
            <a href={CV} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Read my resume
            </a>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {SOCIAL_LINKS.map(({ href, label, external }) => (
              <li key={label}>
                <a
                  href={href}
                  className="classic-link"
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="work" className="px-6 pb-16 sm:px-8 md:pb-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="sr-only">Work</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {data.slice(0, 2).map((project) => (
              <CaseStudyCard key={project.id} project={project} large />
            ))}
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {data.slice(2, 5).map((project) => (
              <CaseStudyCard key={project.id} project={project} />
            ))}
          </div>
          <Link to="/case-studies" className="btn-secondary mt-12">
            All case studies
          </Link>
        </div>
      </section>

      <section
        id="jobs"
        className="border-t border-[var(--color-rule)] px-6 py-16 sm:px-8 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl">Where I’ve worked</h2>
          <ol className="mt-8">
            {jobs.map((job) => (
              <li key={job.place} className="job-row">
                <span className="font-display text-2xl">
                  {job.slug ? (
                    <Link to={`/case-studies/${job.slug}`} className="classic-link">
                      {job.place}
                    </Link>
                  ) : (
                    job.place
                  )}
                </span>
                <span>
                  {job.role}
                  {job.note && (
                    <span className="block text-[var(--color-muted)]">{job.note}</span>
                  )}
                </span>
                <span className="text-[var(--color-muted)]">{job.dates}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ClassicSkills />
    </>
  );
};

export default ClassicHomePage;
