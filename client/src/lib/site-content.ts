import {
  Bot,
  Cloud,
  Code,
  Database,
  GitBranch,
  Globe,
  Lock,
  Network,
  ShieldCheck,
  Users,
  Workflow,
} from "lucide-react";

export const homeServiceCards = [
  {
    icon: Network,
    title: "System-to-system integrations",
    description:
      "Secure API integrations connecting CRM, ERP, payment, and business data tools into one dependable flow.",
  },
  {
    icon: Workflow,
    title: "AI-driven automation",
    description:
      "Workflow automation and intelligent process routing to reduce manual effort and improve consistency.",
  },
  {
    icon: Lock,
    title: "Secure application development",
    description:
      "Enterprise-grade applications built with secure engineering practices and quality assurance from day one.",
  },
  {
    icon: GitBranch,
    title: "DevOps & CI/CD pipelines",
    description:
      "Reliable release pipelines, automated testing, and production monitoring to protect uptime and quality.",
  },
];

export const processSteps = [
  "Discovery & requirements",
  "Design & architecture",
  "Secure build",
  "Deployment & monitoring",
  "Continuous improvement",
];

export const testimonials = [
  {
    quote:
      "Clear communication, predictable delivery, and a real focus on security. They became an extension of our team.",
    author: "Operations Director",
    company: "Financial Services Firm",
  },
  {
    quote:
      "We needed a partner who understood both legacy constraints and modern targets. Sparkling Peach delivered both.",
    author: "CTO",
    company: "Healthcare Provider",
  },
  {
    quote:
      "Risk-aware from day one. No surprises, transparent timelines, and outcomes we could measure.",
    author: "Head of Digital",
    company: "Logistics Enterprise",
  },
];

export const serviceDetailCards = [
  {
    icon: Network,
    title: "System integrations",
    what: "Connect core business systems through secure, reliable APIs and event-driven workflows.",
    who: "Operations teams with disconnected tooling, duplicate data, and manual reconciliation overhead.",
    outcome: "Consistent data flow, fewer failures, and lower operational friction.",
  },
  {
    icon: Bot,
    title: "AI business flows",
    what: "Design practical automation journeys that combine AI assistance with clear governance and controls.",
    who: "Teams that need faster execution while keeping quality, compliance, and auditability intact.",
    outcome: "Reduced manual effort, faster cycle times, and higher process consistency.",
  },
  {
    icon: Users,
    title: "UX & accessibility",
    what: "Create accessible digital products with clear user journeys and WCAG 2.1-aligned interaction patterns.",
    who: "Public and regulated organisations that must serve broad audiences and reduce usability risk.",
    outcome: "Higher adoption, improved accessibility posture, and better user confidence.",
  },
  {
    icon: GitBranch,
    title: "DevOps & CI/CD",
    what: "Implement secure delivery pipelines with automated testing, release controls, and environment observability.",
    who: "Engineering teams with slow releases, fragile deployments, or inconsistent environments.",
    outcome: "Safer releases, stronger uptime, and measurable deployment reliability.",
  },
];

export const complianceItems = [
  {
    icon: ShieldCheck,
    title: "Cyber Essentials",
    summary:
      "Infrastructure practices aligned to UK baseline cyber security expectations.",
    points: [
      "Hardened access control and endpoint hygiene",
      "Operational controls that reduce avoidable risk",
    ],
  },
  {
    icon: Lock,
    title: "GDPR compliance",
    summary: "Data protection by design across architecture, storage, and processing decisions.",
    points: [
      "Clear handling boundaries for personal data",
      "Privacy-first implementation and retention controls",
    ],
  },
  {
    icon: Globe,
    title: "Accessibility compliance",
    summary: "Interfaces designed with WCAG 2.1 principles as part of delivery, not as rework.",
    points: [
      "Inclusive interaction and content structure",
      "Accessibility checks embedded in QA workflows",
    ],
  },
];

export const projectCaseStudies = [
  {
    name: "Operations Integration Programme",
    overview:
      "Unified data across finance, CRM, and customer support into a secure operational backbone.",
    problem:
      "Teams were managing inconsistent records across systems, causing delays and reporting uncertainty.",
    solution:
      "Delivered API integration services with validation layers, monitoring, and resilient retry handling.",
    techStack: ["React", "Node.js", "PostgreSQL", "AWS"],
    outcome: "Reduced reconciliation effort by 42% and improved operational reporting confidence.",
  },
  {
    name: "Compliance Automation Workflow",
    overview:
      "Introduced AI-assisted triage and process orchestration for internal compliance operations.",
    problem:
      "Manual policy and evidence workflows were slowing response times and creating avoidable quality drift.",
    solution:
      "Built controlled automation flows with review gates, audit trails, and exception handling.",
    techStack: ["TypeScript", "Python", "PostgreSQL", "OpenAI"],
    outcome: "Cut average handling time by 35% while improving audit readiness.",
  },
  {
    name: "Secure Delivery Modernisation",
    overview:
      "Reworked release engineering for a critical customer-facing platform.",
    problem:
      "Deployments required manual intervention and introduced service reliability risk.",
    solution:
      "Implemented CI/CD with automated testing, staged environments, and production observability.",
    techStack: ["GitHub Actions", "Docker", "AWS", "Prometheus"],
    outcome: "Achieved predictable low-risk releases and sustained near-zero deployment incidents.",
  },
];

export const technologyGroups = [
  {
    icon: Code,
    title: "Frontend stack",
    items: ["React", "TypeScript", "Tailwind CSS", "Accessible component patterns"],
  },
  {
    icon: Cloud,
    title: "Backend stack",
    items: ["Node.js", "Python", "REST APIs", "Event-driven services"],
  },
  {
    icon: Database,
    title: "Databases",
    items: ["PostgreSQL", "Redis", "Data modelling", "Migration strategy"],
  },
  {
    icon: Cloud,
    title: "Cloud infrastructure",
    items: ["AWS", "Azure", "Secure networking", "Monitoring and alerting"],
  },
  {
    icon: Bot,
    title: "AI tooling",
    items: ["OpenAI", "Anthropic", "Prompt workflows", "Evaluation and guardrails"],
  },
  {
    icon: GitBranch,
    title: "DevOps practices",
    items: ["CI/CD automation", "Release governance", "Infrastructure as code", "Observability"],
  },
];

export const teamProfiles = [
  {
    name: "Paul",
    role: "Co-Founder",
    bio: "Leads platform architecture, secure engineering decisions, and cloud delivery standards.",
    initials: "PA",
  },
  {
    name: "Duncan",
    role: "Co-Founder",
    bio: "Leads client delivery, operating model design, and transparent stakeholder communication.",
    initials: "DU",
  },
];
