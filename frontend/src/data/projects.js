/**
 * Featured Projects Data
 * ----------------------
 * Key professional projects aligned with Khushi Maisuriya's resume.
 * Proprietary company/client work is presented accurately without fake open-source links.
 */

export const PROJECTS = [
  {
    id: "crm-platform-krayin",
    title: "CRM Platform (Krayin CRM)",
    category: "Enterprise CRM & AI",
    description:
      "Custom Laravel CRM platform built on Krayin with unified Customer 360 views, SLA-monitored support ticketing, and an AI CRM Assistant powered by Google Gemini.",
    highlights: [
      "AI CRM Assistant with meeting-note analysis & AI Note Memory",
      "Customer 360 unified view across leads, projects & tickets",
      "Project & Deliverables, Task Management & Sales Intelligence",
      "Support Tickets with SLA monitoring & multi-level escalation",
    ],
    technologies: ["Laravel", "MySQL", "Vue.js", "Blade", "Gemini AI"],
    accent: "purple",
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "meridian-storyboard",
    title: "Meridian Storyboard",
    category: "AI Content Workflow",
    description:
      "An AI-assisted storyboard platform featuring a real-time chatbot for generating storyboard scripts from user prompts and managing scripts end to end.",
    highlights: [
      "Real-time AI storyboard script generation from user input",
      "End-to-end script management and storyboard screens",
      "Structured Blade frontend workflow integration",
    ],
    technologies: ["Laravel", "Blade", "AI Integration"],
    accent: "blue",
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "q5-meridian-subscription",
    title: "Q5 Partners & Meridian Subscription Platform",
    category: "Subscriptions & Analytics",
    description:
      "Subscription management and analytics platform supporting plan lifecycle operations, fine-grained RBAC, Redis caching, and payment gateway workflows.",
    highlights: [
      "Subscription management: renewals, upgrades & expirations",
      "Fine-grained RBAC across client-facing & internal platforms",
      "Real-time Highcharts analytics dashboards",
      "Redis caching/queues & payment gateway integration",
    ],
    technologies: ["Laravel", "MySQL", "Redis", "Highcharts"],
    accent: "violet",
    githubUrl: "",
    liveUrl: "",
  },
];
