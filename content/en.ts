// All English copy for the landing page. Must mirror the shape of vi.ts.
import type { Dictionary } from "./vi";

const en: Dictionary = {
  meta: {
    title: "Hi Daniel! — The next-generation learning platform",
    description:
      "Workspace, the fresh and smart core management system for schools, academies and companies: learning management, live classes, AI course authoring and learning analytics.",
  },

  nav: {
    links: [
      { label: "Products", href: "#products" },
      { label: "Features", href: "#features" },
      { label: "LMS", href: "/en/lms/" },
      { label: "Courses", href: "lms:/courses" },
      { label: "Pricing", href: "/en/pricing/" },
      { label: "Blog", href: "/en/blog/" },
    ],
    login: "Log in",
    danLogin: "Log in to Workspace",
    cta: "Sign up free",
    menu: "Menu",
  },

  betaForm: {
    eyebrow: "Early Beta",
    title: "Request a test account",
    intro:
      "Hi Daniel! is in Early Beta. Leave your details and the Hi Daniel! team will review your request and contact you about a test account.",
    name: "Full name",
    email: "Email",
    phone: "Phone number",
    role: "You are",
    choose: "Choose one",
    roles: {
      teacher: "Teacher",
      tutor: "Tutor",
      lecturer: "Lecturer",
      school: "School",
      center: "Training centre",
      business: "Business",
      other: "Other",
    },
    organization: "School / organisation",
    message: "What you need",
    messagePlaceholder: "For example: number of classes, learners, the tools you want to try…",
    optional: "optional",
    required: "Please fill this in.",
    invalidEmail: "Please enter a valid email.",
    invalidPhone: "Please enter a valid phone number.",
    privacy: "Your details are only used to review your test-account request and to contact you.",
    submit: "Send request",
    sending: "Sending…",
    cancel: "Cancel",
    close: "Close",
    sentTitle: "Request sent.",
    sentText: "Thank you. The Hi Daniel! team will review it and contact you by email.",
    error: "Your request could not be sent. Please check your connection and try again in a few minutes.",
    notConnected: "The form is not connected yet, so requests cannot be sent.",
    betaPage: "See the Beta page",
    subject: "Early Beta account request",
  },

  danPlatform: {
    eyebrow: "Workspace · Dan Platform — seven modules for managing and operating classes and courses",
    title: "Dan Platform",
    summary:
      "Dan Platform is a sub-item within Workspace — the core management system — with seven modules to organise, manage and operate classes, courses, training, surveys, discussions and live engagement on a single unified platform.",
    detail:
      "Within Workspace, Dan Platform is the platform for managing and operating classes and courses, built for teachers, lecturers, businesses and training providers. It supports class management, tests, surveys, polls, discussions and interactive games during teaching. The goal is to simplify the work of training organisers while making learning convenient and lively.",
    modules: [
      { icon: "training", name: "Dan Training", text: "Manage programmes, courses, classes, learners and training content." },
      { icon: "survey", name: "Dan Survey", text: "Design, publish and summarise survey results." },
      { icon: "polling", name: "Dan Polling", text: "Run votes, gather opinions and answer quick questions in real time." },
      { icon: "discussion", name: "Dan Discussion", text: "Run group discussions and consolidate opinions." },
      { icon: "game", name: "Dan Gamification", text: "Create and run interactive games that boost learner participation." },
      { icon: "play", name: "Dan PLAY", text: "Live interactive games in class that boost engagement and instant feedback." },
      { icon: "proview", name: "Proview", text: "Interactive conferences, QR questions, attendance and reports." },
    ],
    visit: "Visit Workspace",
    login: "Log in to Workspace",
    notLive: "Dan Platform has no public address yet. The access buttons will appear here once the system is ready.",
  },

  hero: {
    badge: "New · Hi Daniel! 2.0",
    titleLines: ["Learning, lit up.", "Teaching, made light."],
    subtitle:
      "Workspace is the core management system for organising, managing and operating classes and courses: build courses, teach live, grade work and follow every learner's progress — fast, fun and ridiculously easy to use.",
    primary: "About the Beta",
    secondary: "Explore the products",
    // "Explore the products" opens the brand film (components/BrandFilmDialog.tsx).
    videoTitle: "Hi Daniel! — Brand film",
    videoClose: "Close video",
    note: "The closed Beta is for invited users — public sign-up is not open.",
  },

  mock: {
    greeting: "Good morning, Minh Anh",
    sub: "You have 2 classes and 1 assignment today.",
    nav: ["Overview", "Courses", "Schedule", "Assignments", "Achievements"],
    weekly: "Study time this week",
    days: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
    continue: "Continue learning",
    streak: "day streak",
    upcoming: "Up next",
    liveNow: "Live now",
    chips: {
      xp: "+120 XP",
      assignment: "Assignment graded: 9.5",
      live: "IELTS class starts in 5 min",
    },
    studioPrompt: "Create a 10-question quiz on the present perfect",
    studioGenerating: "AI is writing questions…",
    insightsKpi: ["Active learners", "Completion rate", "Avg. score"],
    chat: ["Quick question on #3!", "Slides are super clear", "Got it now 🎉"],
  },

  manifesto: {
    eyebrow: "Why Hi Daniel!",
    text: "We believe learning should feel like a conversation — warm, exciting and never boring. Hi Daniel! brings every teaching and learning tool into one place, so teachers spend their time on students instead of paperwork.",
    highlight: ["a conversation", "one place", "students"],
  },

  products: {
    eyebrow: "The product family",
    title: "One platform. Five major tools.",
    subtitle: "Workspace is the core management system; Dan Platform is a sub-item within Workspace with seven modules, alongside five tools: LMS, Insight, Studio, Live and Access. Use them on their own or together — as each one launches.",
    items: [
      {
        key: "lms",
        name: "Hi Daniel! LMS",
        tagline: "All-in-one learning management",
        description:
          "Build courses, organise classes, assign work and follow every learner's progress from one clear dashboard.",
        points: ["Personalised learning paths", "Automatic gradebook"],
      },
      {
        key: "live",
        name: "Hi Daniel! Live",
        tagline: "Live classes that feel alive",
        description:
          "Run online sessions through Zoom or Google Meet links, with a real-time leaderboard right in the class.",
        points: ["Sessions via Zoom / Google Meet links", "In-class leaderboard"],
      },
      {
        key: "studio",
        name: "Hi Daniel! Studio",
        tagline: "Author lessons with AI",
        description:
          "Turn an idea into a complete lesson, slide deck and quiz in minutes with your AI co-author.",
        points: ["Quiz question generation"],
      },
      {
        key: "insights",
        name: "Hi Daniel! Insight",
        tagline: "Learning analytics",
        description:
          "Real-time reports spot learners who need help early and measure the impact of every course.",
        points: ["At-risk learner alerts", "Parent reports", "Leadership dashboards"],
      },
      {
        key: "access",
        name: "Hi Daniel! Access",
        tagline: "The fifth major tool",
        description: "One of the five major tools of the ecosystem, being finished. Its features and launch timing will be published when it is ready.",
        points: [],
      },
    ],
    inProgress: "Being finished",
    learnMore: "Learn more",
    comingSoon: "Coming soon",
  },

  features: {
    eyebrow: "Features",
    title: "Everything you need. Not one click more.",
    // REM-005 U3 (MP08 consolidation): the AI teaching assistant is not
    // implemented yet — its card is labelled planned, not presented as live.
    comingSoon: "Coming soon",
    items: [
      {
        icon: "bot",
        title: "24/7 AI teaching assistant",
        text: "Answers questions, suggests practice and summarises lessons for every learner.",
        planned: true,
      },
      {
        icon: "trophy",
        title: "Gamification",
        // REM-005 U4: only the leaderboard (Live classroom) and active-day
        // count (LMS) are implemented — XP and achievement badges are not.
        text: "Live-class leaderboards and each learner's active study days.",
        planned: false,
      },
      {
        icon: "check",
        title: "Auto-grading",
        // REM-005 U5: server-side grading exists for multiple-choice quizzes
        // only (LMS grading.ts) — fill-in and matching do not exist yet.
        text: "Multiple choice — scored instantly.",
        planned: false,
      },
      {
        icon: "plug",
        title: "Built-in integrations",
        // REM-005 U6: only Zoom (Live, link-based) and VNPay (LMS payments)
        // are implemented — Google Workspace, Microsoft 365 and Zalo are not.
        text: "Live classes via Zoom, payments via VNPay.",
        planned: false,
      },
      {
        icon: "shield",
        title: "Enterprise-grade security",
        // REM-005 U7: password hashing (scrypt) + TLS + role-based access are
        // implemented — daily backups are not evidenced, so not claimed.
        text: "Securely hashed passwords, encrypted connections, role-based access.",
        planned: false,
      },
    ],
  },


  cta: {
    title: "Ready to say “Hi” to a new way of learning?",
    subtitle: "The closed Beta is for invited users. See the scope of testing and the status of each product.",
    primary: "About the Beta",
  },

  // REM-005 U10 (MP08 final stabilization, patch 21): the LMS capabilities
  // below are PLANNED, not verified — REM-013 (LMS staging verification) was
  // never authorized, so no LMS capability on this page has executed
  // evidence. The page labels every capability "Coming soon" and states the
  // LMS is not open to the public yet. When REM-013 verifies a capability,
  // drop its pill and reword to present tense.
  lmsPage: {
    meta: {
      title: "Hi Daniel! LMS — Learning management system",
      description:
        "Hi Daniel! LMS is a learning management system in development — create courses, manage lessons and learners, set assignments, grade them and follow learning progress.",
    },
    eyebrow: "Hi Daniel! LMS",
    title: "Teach, learn and track progress in one place.",
    subtitle:
      "Hi Daniel! LMS helps teachers build courses, set and grade assignments, while learners follow a clear path and see how far they have come.",
    // REM-005 U10 (patch 21): every capability on this page is planned —
    // shown with the "Coming soon" pill; the note states the LMS is not open
    // to the public yet and the features are unverified on any release.
    comingSoon: "Coming soon",
    plannedNote:
      "Hi Daniel! LMS is in development and not open to the public yet. The features below are planned — they have not been verified on a release.",
    register: "Sign up free",
    login: "Log in",
    courses: "Browse courses",
    notLive: "Hi Daniel! LMS is not open to the public yet. Sign-in and sign-up buttons will appear here once it is ready.",
    featuresTitle: "What the LMS will offer",
    features: [
      {
        icon: "course",
        title: "Course management",
        text: "Create courses with a description, cover image, level and a price or free access. Keep them as drafts, publish or archive them.",
      },
      {
        icon: "lessons",
        title: "Lesson management",
        text: "Split courses into modules and lessons: video, reading, quiz and assignment. Reorder them and attach materials only enrolled learners can download.",
      },
      {
        icon: "students",
        title: "Learner management",
        text: "Learners enrol in free courses themselves; administrators can grant or revoke access for each person.",
      },
      {
        icon: "grading",
        title: "Assignments and grading",
        text: "Learners submit text or a file. Teachers grade and leave feedback; quizzes are graded instantly on the server.",
      },
      {
        icon: "progress",
        title: "Progress tracking",
        text: "Every learner sees their progress per course, completed lessons and what to study next in “My learning”.",
      },
      {
        icon: "teach",
        title: "Teaching area",
        text: "The courses a teacher runs, a gradebook per learner and a page for grading assignments.",
      },
      {
        icon: "admin",
        title: "Administration",
        text: "Manage courses, curricula, learners and access, with a log of important changes.",
      },
    ],
    rolesTitle: "A space for every role",
    roles: [
      { name: "Learners", text: "Sign up, verify their email, enrol, study, take quizzes, submit assignments and see their grades." },
      { name: "Teachers", text: "Write assignments, grade, give feedback and follow the gradebook of the courses they run." },
      { name: "Administrators", text: "Manage every course, lesson, learner and access right." },
    ],
    // REM-005 U10 (patch 21): the interface language is planned, not verified.
    note: "Planned: Vietnamese interface, with English available.",
    ctaTitle: "Get started with Hi Daniel! LMS",
    ctaOpen: "Open the LMS",
    backHome: "Back to home",
  },

  footer: {
    tagline: "A fresh learning platform for a new generation.",
    columns: [
      {
        title: "Product",
        links: [
          { label: "All products", href: "/en/products/" },
          { label: "Dan Platform", href: "/en/products/#dan-platform" },
          { label: "LMS", href: "/en/lms/" },
          { label: "Pricing", href: "/en/pricing/" },
        ],
      },
      {
        title: "Solutions",
        links: [{ label: "Schools", href: "/en/solutions/" }, { label: "Academies", href: "/en/solutions/" }, { label: "Companies", href: "/en/solutions/" }, { label: "Independent teachers", href: "/en/solutions/" }],
      },
      {
        title: "Resources",
        links: [{ label: "Blog", href: "/en/blog/" }, { label: "Help center", href: "/en/help/" }],
      },
      {
        title: "Company",
        links: [{ label: "About", href: "/en/about/" }, { label: "Contact", href: "/en/contact/" }, { label: "Beta", href: "/en/beta/" }],
      },
    ],
    rights: "© 2026 Hi Daniel! All rights reserved.",
  },
};

export default en;
