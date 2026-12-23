import didI from "../assets/lead/did-i.webp";
import anithrift from "../assets/lead/anithrift.webp";
import pasteproof from "../assets/lead/pasteproof.webp";
import freddieMac from "../assets/lead/freddie-mac.webp";
import ibmSearch from "../assets/lead/ibm-search.webp";
import civichall from "../assets/lead/civichall.webp";
import fledge from "../assets/lead/fledge.webp";
import civicshq from "../assets/lead/civicshq.webp";
import jasaron from "../assets/lead/jasaron.webp";

export const TOOLS_URL = "https://aaronlb912.github.io/";

export const jobs = [
  { role: "Web Development Specialist", place: "Touchstone Energy Cooperative", dates: "Feb 2026 to now", note: "I build and update sites in its website builder, used by 400 member co-ops for 650 sites." },
  { role: "Web Platform Developer", place: "Freddie Mac", dates: "Jun 2024 to Sep 2025", slug: "freddie-mac" },
  { role: "Drupal Developer", place: "IBM", dates: "May 2022 to May 2023", slug: "ibm-search" },
  { role: "Drupal Web Developer", place: "Yes& Agency", dates: "May to Dec 2021" },
  { role: "Senior Web Coordinator", place: "Jasaron Learning Institute", dates: "May 2020 to Jun 2024", slug: "jasaron" },
];

export const lines = {
  "did-i": "A reminder app that asks one question at a time.",
  anithrift: "A marketplace for anime merch. The waitlist is open.",
  pasteproof: "Website for a tool that warns you before you paste secrets.",
  civichall: "A Drupal site a town clerk can set up.",
  fledge: "An editor that lets clients change their own site.",
  "freddie-mac": "Page rebuilds and reviews on its public Drupal site.",
  "ibm-search": "Better search for IBM support pages.",
  civicshq: "A site for bills and the people who vote on them. Being rebuilt.",
  jasaron: "Four years of web work for a learning institute.",
};

export const leadImages = {
  "did-i": didI,
  anithrift,
  pasteproof,
  "freddie-mac": freddieMac,
  "ibm-search": ibmSearch,
  civichall,
  fledge,
  civicshq,
  jasaron,
};
