import React from "react";
import { Link } from "react-router-dom";
import { useTitle } from "./hooks.js";

const NotFoundPage = () => {
  useTitle("Page not found - Aaron Bryant");

  return (
    <section className="px-6 pb-20 pt-10 sm:px-8 md:pt-16">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-5xl sm:text-6xl">That page isn’t here</h1>
        <p className="mt-5 text-xl">The link may be old. The work is all still up.</p>
        <Link to="/case-studies" className="btn-primary mt-8">
          See the case studies
        </Link>
      </div>
    </section>
  );
};

export default NotFoundPage;
