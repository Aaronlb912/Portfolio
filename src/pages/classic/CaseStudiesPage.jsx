import React from "react";
import { data } from "../../data/data.js";
import CaseStudyCard from "../../components/classic/CaseStudyCard.jsx";
import { useTitle } from "./hooks.js";

const CaseStudiesPage = () => {
  useTitle("Case studies - Aaron Bryant");

  return (
    <section className="px-6 pb-20 pt-10 sm:px-8 md:pt-16">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-5xl sm:text-6xl">Case studies</h1>
        <p className="mt-5 max-w-2xl text-xl">
          My own apps, and work for clients and employers.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {data.map((project) => (
            <CaseStudyCard key={project.id} project={project} heading="h2" />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesPage;
