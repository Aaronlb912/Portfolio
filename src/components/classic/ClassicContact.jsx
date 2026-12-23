import React from "react";
import { CONTACT_EMAIL } from "../../data/data.js";
import { SOCIAL_LINKS } from "../SocialLinks.jsx";
import ContactForm from "./ContactForm.jsx";

const ClassicContact = () => (
  <section
    id="contact"
    className="border-t border-[var(--color-rule)] px-6 py-16 sm:px-8 md:py-20"
  >
    <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="text-4xl sm:text-5xl">Write to me</h2>
        <p className="mt-5 max-w-md text-lg">
          Hiring for front{"\u2011"}end or Drupal? Full-time, contract, or one project.
          I’ll write back.
        </p>
        <ul className="mt-8 space-y-1">
          {SOCIAL_LINKS.map(({ href, label, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                className="contact-link"
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <Icon aria-hidden="true" />
                {label === "Email" ? CONTACT_EMAIL : label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <ContactForm />
    </div>
  </section>
);

export default ClassicContact;
