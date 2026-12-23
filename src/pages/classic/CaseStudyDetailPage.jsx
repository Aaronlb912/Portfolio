import React, { useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { data } from "../../data/data.js";
import CaseStudyCard from "../../components/classic/CaseStudyCard.jsx";
import { HOME_TITLE, useTitle } from "./hooks.js";

const Screenshots = ({ project }) => {
  const [current, setCurrent] = useState(0);
  const shots = project.screenshots;
  const shot = shots[current];

  return (
    <div className="mt-12">
      <a href={shot.src} target="_blank" rel="noopener noreferrer" className="block">
        <img
          src={shot.src}
          alt={`${project.name}: ${shot.alt}, open full size`}
          className="shot"
        />
      </a>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Screenshots">
        {shots.map((item, index) => (
          <button
            key={item.alt}
            type="button"
            aria-pressed={index === current}
            onClick={() => setCurrent(index)}
            className="shot-button"
          >
            {item.alt}
          </button>
        ))}
      </div>
    </div>
  );
};

const CaseStudyDetailPage = () => {
  const { slug } = useParams();
  const index = data.findIndex((item) => item.slug === slug);
  const project = data[index];
  useTitle(project ? `${project.name} case study - Aaron Bryant` : HOME_TITLE);

  if (!project) {
    return <Navigate to="/case-studies" replace />;
  }

  const { story } = project;
  const others = [1, 2, 3].map((step) => data[(index + step) % data.length]);

  return (
    <article className="px-6 pb-20 pt-10 sm:px-8 md:pt-16">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-5xl sm:text-7xl">{project.name}</h1>
        <p className="mt-5 max-w-3xl text-xl">{project.description}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Visit the site
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Read the code on GitHub
            </a>
          )}
          {project.status && <p className="font-semibold">{project.status}</p>}
        </div>

        <Screenshots key={slug} project={project} />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          {story && (
            <div className="study-text">
              <h2>What I did</h2>
              <p>{story.role}</p>
              <h2>The problem</h2>
              <p>{story.problem}</p>
              <h2>How it turned out</h2>
              <p>{story.result}</p>
            </div>
          )}
          <div className="study-text">
            <h2>What’s in it</h2>
            <ul>
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2>Built with</h2>
            <p>{project.tags.join(", ")}</p>
          </div>
        </div>

        <section className="mt-20">
          <h2 className="text-4xl">More work</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {others.map((item) => (
              <CaseStudyCard key={item.id} project={item} />
            ))}
          </div>
        </section>
      </div>
    </article>
  );
};

export default CaseStudyDetailPage;
