/**
 * ============================================================
 *  SITE SETTINGS — edit this file first.
 *  Your name, tagline, links and the "About" text all live here.
 * ============================================================
 */
const siteConfig = {
  name: "Your Name", // TODO: your name
  initials: "YN", // shown in the top-left logo
  tagline: "Electrical Engineering with Computing @ MIT", // TODO: one-line tagline
  intro:
    "I design hardware from schematic to working board — PCBs, embedded firmware, and power electronics.", // TODO: 1–2 sentences

  // Full URL your site will live at (used for link previews). Update after deploying.
  url: "https://your-site.vercel.app",

  links: {
    email: "you@mit.edu", // TODO
    linkedin: "https://www.linkedin.com/in/your-handle", // TODO
    github: "https://github.com/your-handle", // TODO
    resume: "", // optional: e.g. "/resume.pdf" (put the PDF in /public)
  },

  about: [
    // Each string is one paragraph in the About section. TODO: write your own.
    "I'm an EECS student focused on circuits, PCB design, embedded systems and power electronics.",
    "Outside class I work on student hardware teams and build my own boards and drones.",
  ],

  // Skills listed in the About section, grouped.
  skills: {
    Hardware: ["KiCad", "LTspice", "PCB layout", "Power electronics"],
    Software: ["C++", "Python", "Java", "Git"],
    Mechanical: ["Onshape", "SolidWorks"],
  },
};

export default siteConfig;
