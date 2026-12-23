import React from "react";
import { Link } from "react-router-dom";
import { TOOLS_URL } from "../../data/site.js";

const ClassicFooter = () => (
  <footer className="border-t border-[var(--color-rule)] px-6 py-8 sm:px-8">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-3">
      <p className="mr-auto">Aaron Bryant, {new Date().getFullYear()}</p>
      <Link to="/case-studies" className="classic-link">
        All case studies
      </Link>
      <a href={TOOLS_URL} target="_blank" rel="noopener noreferrer" className="classic-link">
        Free tools I made
      </a>
    </div>
  </footer>
);

export default ClassicFooter;
