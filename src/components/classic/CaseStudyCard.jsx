import React from "react";
import { Link } from "react-router-dom";
import { leadImages, lines } from "../../data/site.js";

const CaseStudyCard = ({ project, large = false, heading: Heading = "h3" }) => (
  <Link to={`/case-studies/${project.slug}`} className="project-card">
    <img src={leadImages[project.slug]} alt="" width="1280" height="768" />
    <div className={large ? "p-6" : "p-5"}>
      <Heading className={large ? "text-3xl" : "text-2xl"}>{project.name}</Heading>
      <p className={`mt-1.5 text-[var(--color-muted)] ${large ? "text-lg" : ""}`}>
        {lines[project.slug]}
      </p>
    </div>
  </Link>
);

export default CaseStudyCard;
