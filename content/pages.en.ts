// English copy for the sub-pages. Mirrors pages.vi.ts (same slugs, same structure).
import type { Page, PageSlug, PagesCommon } from "./page-types";

export const pagesCommonEn: PagesCommon = {
  statusLabels: {
    available: "Available",
    closedBeta: "Closed Beta",
    comingSoon: "Coming soon",
    planned: "Planned",
    unavailable: "Temporarily unavailable",
  },
  statusLegend: {
    available: "Open to users within the announced scope.",
    closedBeta: "Being tested in a controlled way with invited users; not public.",
    comingSoon: "Being finished; not yet open to users.",
    planned: "Part of the roadmap; no trial version yet.",
    unavailable: "Offered or intended, but currently paused.",
  },
  home: "Back to home",
  skip: "Skip to main content",
};

export const pagesEn: Record<PageSlug, Page> = {
  products: {
    meta: {
      title: "Products — Hi Daniel!",
      description:
        "The products in the Hi Daniel! ecosystem and the current status of each: Dan Platform (including the PLAY module) and 5 major tools: LMS, Insight, Studio, Live, Access.",
    },
    eyebrow: "Ecosystem",
    title: "The Hi Daniel! products",
    subtitle: "Every product carries a clear status label, so you can tell what is usable now and what is still being finished.",
    sections: [
      {
        id: "dan-platform",
        title: "Products",
        cards: [
          {
            title: "Dan Platform",
            status: "closedBeta",
            text: "A training and engagement platform for teachers, lecturers and training organisations: classes, quizzes, surveys, polls, discussions and interactive games.",
            points: ["Dan Training · Dan Survey · Dan Polling · Dan Discussion · Dan Gamification", "Players join a game with a PIN or a QR code", "Dan PLAY: an interactive game module inside Dan Platform (coming soon)"],
            caption: "Current limits: not public yet; not verified for very large classes.",
          },
          {
            title: "Hi Daniel! LIVE",
            status: "comingSoon",
            text: "Supports online sessions run through links (Zoom, Google Meet) with a real-time in-class leaderboard.",
            caption: "Current limits: LIVE is not its own video platform; no built-in whiteboard or recording.",
          },
          {
            title: "Hi Daniel! STUDIO",
            status: "comingSoon",
            text: "A content authoring tool with an AI assistant, starting with multiple-choice question generation.",
            caption: "Current limits: no SCORM or PDF export yet.",
          },
          {
            title: "Hi Daniel! Insight",
            status: "planned",
            text: "One of the 5 major tools: learning analytics for teachers and schools. Not open; it will launch only after the data-safety items are done.",
          },
          {
            title: "Hi Daniel! Access",
            status: "planned",
            text: "One of the 5 major tools, being finished. Details will be published when it is ready.",
          },
          {
            title: "Hi Daniel! LMS",
            status: "planned",
            text: "A learning management system: courses, lessons, assignments and progress tracking. Not open to the public.",
            href: "/en/lms/",
            linkLabel: "See the LMS page",
          },
        ],
      },
      {
        title: "What the status labels mean",
        cards: [
          { title: "Available", status: "available", text: "Open to users within the announced scope." },
          { title: "Closed Beta", status: "closedBeta", text: "Being tested in a controlled way with invited users; not public." },
          { title: "Coming soon", status: "comingSoon", text: "Being finished; not yet open to users." },
          { title: "Planned", status: "planned", text: "Part of the roadmap; no trial version yet." },
          { title: "Temporarily unavailable", status: "unavailable", text: "Offered or intended, but currently paused." },
        ],
      },
    ],
    cta: { label: "Learn about the Beta", href: "/en/beta/" },
  },

  solutions: {
    meta: {
      title: "Solutions — Hi Daniel!",
      description: "Hi Daniel! helps schools, training centres, companies and independent teachers run training and classroom engagement.",
    },
    eyebrow: "Solutions",
    title: "For people who teach and organise training.",
    subtitle: "One ecosystem, seen through the needs of each group. See the Products page for the status of every product.",
    sections: [
      {
        cards: [
          {
            title: "Schools",
            text: "Manage classes, run quick in-class checks and surveys, and bring friendly competition into lessons.",
            points: ["Dan Platform: classes, quizzes, surveys", "Dan PLAY: learning through games, a module inside Dan Platform (coming soon)"],
            href: "/en/products/",
            linkLabel: "See products",
          },
          {
            title: "Training centres",
            text: "Organise courses, learner lists and interactive activities that keep learners engaged.",
            points: ["Dan Platform: programmes, classes, learners", "LMS: online courses (planned)"],
            href: "/en/products/",
            linkLabel: "See products",
          },
          {
            title: "Companies",
            text: "Run internal training with surveys, polls and group discussion during the session itself.",
            points: ["Dan Platform: surveys, polls, discussions"],
            href: "/en/products/",
            linkLabel: "See products",
          },
          {
            title: "Independent teachers",
            text: "A light toolkit for quick questions and interactive games with your own class.",
            points: ["Dan Platform: Dan Gamification, Dan Polling", "STUDIO: AI-assisted question writing (coming soon)"],
            href: "/en/products/",
            linkLabel: "See products",
          },
        ],
      },
      {
        notice: {
          title: "Rolling it out for your organisation",
          text: "We have not published service plans or an official onboarding process. The contact channel will appear on the Contact page when it is ready.",
        },
      },
    ],
    cta: { label: "Go to Contact", href: "/en/contact/" },
  },

  pricing: {
    meta: { title: "Pricing — Hi Daniel!", description: "Hi Daniel! Pricing V1.0: Free, Plus, Pro, Ultra and Enterprise." },
    eyebrow: "Pricing",
    title: "Pricing V1.0",
    subtitle: "Five plans: Free, Plus, Pro, Ultra and Enterprise.",
    sections: [
      { id: "plans", cards: [] },
      {
        notice: {
          title: "Detailed benefits of each plan",
          text: "Plans are not open for public sign-up and the detailed benefits of each plan have not been published. They will be added here when ready. Prices are per month.",
        },
      },
    ],
    cta: { label: "About the Beta", href: "/en/beta/" },
  },

  about: {
    meta: {
      title: "About Hi Daniel!",
      description: "Hi Daniel! builds an ecosystem of tools that makes teaching and learning lighter on paperwork and fuller of energy.",
    },
    eyebrow: "About us",
    title: "Learning should feel like a conversation.",
    subtitle:
      "Hi Daniel! brings teaching and learning tools into one place, so teachers spend their time on learners, not on paperwork.",
    sections: [
      {
        title: "What we do",
        cards: [
          { title: "Tools for the classroom", text: "Training management, surveys, polls, discussion and interactive games on one platform." },
          { title: "One ecosystem", text: "Each product works on its own; combined, they share one experience and brand." },
        ],
      },
      {
        title: "How we work",
        cards: [
          { title: "We state the real status", text: "We only call something “available” once it is verified; everything else carries a clear label." },
          { title: "Controlled testing", text: "Products go through a closed Beta with invited users before they widen." },
        ],
      },
    ],
    cta: { label: "See the products", href: "/en/products/" },
  },

  contact: {
    meta: { title: "Contact — Hi Daniel!", description: "The official contact channel for Hi Daniel!." },
    eyebrow: "Contact",
    title: "The official contact channel will appear here soon.",
    subtitle: "We only publish contact channels that are real and confirmed.",
    sections: [
      {
        notice: {
          title: "No contact channel published yet",
          text: "Email, phone and official support channels will be added once confirmed. Please do not rely on channels that are not published on this website.",
        },
      },
      {
        title: "In the meantime",
        cards: [
          { title: "Help centre", text: "Common questions about the ecosystem and product status.", href: "/en/help/", linkLabel: "Open help" },
          { title: "About the Beta", text: "Information about the controlled testing phase.", href: "/en/beta/", linkLabel: "See Beta" },
        ],
      },
    ],
  },

  beta: {
    meta: { title: "Beta — Hi Daniel!", description: "About the closed Beta of Hi Daniel!: scope, how to take part and what to know." },
    eyebrow: "Beta",
    title: "Closed Beta: controlled testing.",
    subtitle: "Hi Daniel! is testing with an invited group before widening access.",
    sections: [
      {
        title: "What to know",
        cards: [
          { title: "No public sign-up yet", text: "There are no self-service accounts. Beta access is granted by Hi Daniel! to the invited group." },
          { title: "Scope of testing", text: "The Beta focuses on Dan Platform (including the PLAY module). Other products are not part of it." },
          { title: "Test data", text: "Please do not put real, important data into the Beta." },
        ],
      },
      {
        notice: {
          title: "Register your interest",
          text: "The Beta interest form and the access address will be published here once approved. No information is collected through this website at the moment.",
        },
      },
    ],
    cta: { label: "See product status", href: "/en/products/" },
  },

  help: {
    meta: { title: "Help — Hi Daniel!", description: "Common questions about Hi Daniel!: product status, sign-up, Beta and contact." },
    eyebrow: "Help centre",
    title: "Frequently asked questions",
    subtitle: "Short answers that match the current status.",
    sections: [
      {
        faq: [
          { q: "What is Hi Daniel!?", a: "An ecosystem of tools for teaching and learning: Dan Platform (including the PLAY module) and 5 major tools: LMS, Insight, Studio, Live, Access. Each product has its own status; see the Products page." },
          { q: "Can I create an account now?", a: "Not yet. Public sign-up is not open. Beta access is granted by Hi Daniel! to an invited group." },
          { q: "What is a closed Beta?", a: "A controlled testing phase with a group of invited users, before wider access." },
          { q: "Can I use the LMS yet?", a: "No. The LMS is planned and not open to the public; the features on the LMS page are not verified on a release." },
          { q: "How do I reach Dan Platform?", a: "Its access address has not been published. When it is ready, it will appear on this website." },
          { q: "Does the website support English?", a: "Yes. Switch between Tiếng Việt and English at the top of the page." },
          { q: "How do I contact you?", a: "The official contact channel will be published on the Contact page once confirmed." },
        ],
      },
    ],
    cta: { label: "Go to Contact", href: "/en/contact/" },
  },

  blog: {
    meta: { title: "Blog — Hi Daniel!", description: "Articles and resources from Hi Daniel!." },
    eyebrow: "Blog and resources",
    title: "No articles yet.",
    subtitle: "The first article will appear here.",
    sections: [
      {
        title: "In the meantime",
        cards: [
          { title: "Products", text: "See the status of each product.", href: "/en/products/", linkLabel: "See products" },
          { title: "Help", text: "Common questions.", href: "/en/help/", linkLabel: "Open help" },
        ],
      },
    ],
  },
};
