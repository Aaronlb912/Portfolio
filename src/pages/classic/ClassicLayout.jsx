import React from "react";
import { Outlet } from "react-router-dom";
import ClassicNavbar from "../../components/classic/ClassicNavbar.jsx";
import ClassicContact from "../../components/classic/ClassicContact.jsx";
import ClassicFooter from "../../components/classic/ClassicFooter.jsx";
import { useScrollOnNavigate } from "./hooks.js";

const ClassicLayout = () => {
  useScrollOnNavigate();
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ClassicNavbar />
      <main id="main" className="pt-24">
        <Outlet />
        <ClassicContact />
      </main>
      <ClassicFooter />
    </>
  );
};

export default ClassicLayout;
