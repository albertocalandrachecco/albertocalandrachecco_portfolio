import type { Dictionary } from "./it";

const en: Dictionary = {
  meta: {
    title: "Alberto Calandra Checco — Portfolio",
    description:
      "Portfolio of Alberto Calandra Checco: projects, skills and contact info.",
  },
  nav: {
    about: "About",
    projects: "Projects",
    contact: "Contact",
    languageSwitch: "IT",
  },
  hero: {
    kicker: "Hi, I'm",
    name: "Alberto Calandra Checco",
    role: "Computer Engineer | Construction Site Safety Coordinator (CSE/CSP)",
    tagline:
      "Computer Engineering graduate, working on industrial automation, software development and safety coordination on temporary and mobile construction sites.",
    ctaPrimary: "View projects",
    ctaSecondary: "Get in touch",
  },
  about: {
    title: "About me",
    body: "I hold a degree in Computer Engineering, with coursework focused on programming, databases, software engineering, computer networks and embedded systems. Alongside my technical background, I qualified as a Coordinator for Safety during Design and Execution (CSP/CSE) on temporary and mobile construction sites, combining engineering skills with attention to workplace safety. I enjoy working on projects that bring together automation, software and hands-on problem solving.",
    skillsTitle: "Skills",
    skills: [
      "C / C++ / Java / Python",
      "SQL & Databases",
      "Software Engineering",
      "Computer Networks",
      "Embedded Systems & Industrial Automation",
      "Zelio PLC & Vijeo Citect",
      "CAD (AutoCAD, Catia, Fusion 360)",
      "Construction Site Safety — CSE/CSP, PSC, POS",
      "MATLAB & LaTeX",
    ],
  },
  projects: {
    title: "Projects",
    subtitle:
      "What I'm working on right now: a software product in beta, and the technical challenge of my bachelor's thesis.",
    highlightsTitle: "What it includes",
    viewProject: "View project",
    viewCode: "Source code",
  },
  contact: {
    title: "Contact",
    subtitle:
      "Have a project in mind, or just want to say hi? Fill in the form below.",
    directTitle: "Direct contacts",
    emailLinkLabel: "Email",
    phoneLinkLabel: "Phone",
    locationLabel: "Based in",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "your-email@example.com",
    messageLabel: "Message",
    messagePlaceholder: "Write your message here...",
    submit: "Send message",
    sending: "Sending...",
    success: "Thanks! Your message has been received.",
    error:
      "Something went wrong. Please try again later or email me directly.",
    invalid: "Please check the fields: name, email and message are required.",
  },
  extras: {
    title: "Also in my toolkit",
    subtitle:
      "A couple of other things I like working with, outside the two main projects.",
    items: [
      {
        icon: "printer",
        title: "3D Printer",
        badge: "Prototyping",
        desc: "I use it to prototype mechanical parts and custom components — for example the storage silo caps in my thesis's batching plant. If you have a part to design and print, feel free to reach out.",
      },
      {
        icon: "drone",
        title: "Drone",
        badge: "Certified drone pilot",
        desc: "I hold a drone pilot license (APR specific operations): I use it for aerial footage and site surveys, a natural fit alongside construction site work.",
      },
    ],
  },
  footer: {
    rights: "All rights reserved.",
    builtWith: "Built with Next.js.",
  },
};

export default en;
