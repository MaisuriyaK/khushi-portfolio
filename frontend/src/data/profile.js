import profilePhoto from "../assets/khushi-profile.jpg";

/**
 * Personal & Portfolio Configuration
 * ----------------------------------
 * Aligned with Khushi Maisuriya's resume.
 */

export const PROFILE = {
  brandName: "Khushi.dev",
  name: "Khushi Maisuriya",
  title: "Laravel Developer | PHP Developer | Software Engineer",
  tagline:
    "I build scalable CRM platforms, REST APIs, subscription systems, and AI-powered backend workflows.",
  experienceYears: "3.5+",
  location: "Based in Valsad, Gujarat | Open to Remote & Hybrid Opportunities",
  avatarUrl: profilePhoto,

  email: "maisuriyakhushi@gmail.com",
  phone: "+91 9586408158",

  social: {
    github: "",
    linkedin: "https://www.linkedin.com/in/khushimaisuriya",
  },

  // Place your PDF in frontend/public/resume.pdf and set this to "/resume.pdf"
  resumeUrl: "",
  resumeFileName: "Khushi_Maisuriya_Resume.pdf",

  // Optional EmailJS configuration for direct form delivery without a backend.
  emailJs: {
    serviceId: "",
    templateId: "",
    publicKey: "",
  },
};

export const EDUCATION = [
  {
    degree: "Master of Computer Application (MCA)",
    institution: "Saurashtra University, Rajkot",
    year: "2023",
  },
  {
    degree: "Bachelor of Computer Application (BCA)",
    institution: "Veer Narmad South Gujarat University, Valsad",
    year: "2021",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
