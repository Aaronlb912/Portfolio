import React from "react";
import { tools } from "../../data/data.js";

const groups = [
  { label: "Front end", ids: ["react", "typescript", "nextjs", "tailwind", "figma"] },
  { label: "CMS and back end", ids: ["drupal", "wordpress", "php", "mysql", "node"] },
  {
    label: "Hosting and services",
    ids: ["git", "firebase", "supabase", "stripe", "vercel", "cloudflare"],
  },
];

const ClassicSkills = () => (
  <section
    id="skills"
    className="border-t border-[var(--color-rule)] px-6 py-16 sm:px-8 md:py-20"
  >
    <div className="mx-auto max-w-6xl">
      <h2 className="text-4xl">What I use</h2>
      <div className="mt-10 grid gap-10 sm:grid-cols-3">
        {groups.map((group) => (
          <div key={group.label}>
            <h3 className="text-2xl">{group.label}</h3>
            <ul className="mt-4 space-y-2.5">
              {group.ids.map((id) => {
                const tool = tools.find((item) => item.id === id);
                return (
                  <li key={id} className="flex items-center gap-3">
                    <img src={tool.icon} alt="" width="20" height="20" className="h-5 w-5" />
                    {tool.name}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ClassicSkills;
