// All English copy for the landing page. Must mirror the shape of vi.ts.
import type { Dictionary } from "./vi";

const en: Dictionary = {
  meta: {
    title: "Hi Daniel! — The next-generation learning platform",
    description:
      "A fresh, smart LMS ecosystem for schools, academies and companies: learning management, live classes, AI course authoring and learning analytics.",
  },

  nav: {
    links: [
      { label: "Products", href: "#products" },
      { label: "Features", href: "#features" },
      { label: "Solutions", href: "/en/solutions/" },
      { label: "LMS", href: "/en/lms/" },
      { label: "Pricing", href: "#pricing" },
      { label: "Blog", href: "/en/blog/" },
    ],
    login: "Log in",
    danLogin: "Log in to Dan Platform",
    cta: "Talk to us",
    ctaHref: "/en/contact/",
    menu: "Menu",
  },

  danPlatform: {
    eyebrow: "Service · Training and engagement platform",
    title: "Dan Platform",
    summary:
      "An all-in-one solution to organise, manage and run training, surveys, discussions and live engagement on a single unified platform.",
    detail:
      "Dan Platform is built for teachers, lecturers, businesses and training providers. It supports class management, tests, surveys, polls, discussions and interactive games during teaching. The goal is to simplify the work of training organisers while making learning convenient and lively.",
    modules: [
      { icon: "training", name: "Dan Training", text: "Manage programmes, courses, classes, learners and training content." },
      { icon: "survey", name: "Dan Survey", text: "Design, publish and summarise survey results." },
      { icon: "polling", name: "Dan Polling", text: "Run votes, gather opinions and answer quick questions in real time." },
      { icon: "discussion", name: "Dan Discussion", text: "Run group discussions and consolidate opinions." },
      { icon: "game", name: "Dan Gamification", text: "Create and run interactive games that boost learner participation." },
    ],
    visit: "Visit Dan Platform",
    login: "Log in to the system",
    notLive: "Dan Platform has no public address yet. The access buttons will appear here once the system is ready.",
  },

  hero: {
    badgeTag: "Beta",
    badge: "Hi Daniel! is in its Beta Demo phase",
    badgeHref: "/en/demo/",
    titleLines: ["Learning, lit up.", "Teaching, made light."],
    subtitle:
      "One ecosystem to build courses, set and grade work and follow every learner's progress — growing into live online classes, AI-assisted authoring and learning analytics.",
    primary: "Explore solutions",
    primaryHref: "/en/solutions/",
    secondary: "About the Beta Demo",
    secondaryHref: "/en/demo/",
    note: "Beta Demo phase · Public sign-up is not open yet",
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

  stats: {
    items: [
      // Only figures that can be verified from the product itself (no user, customer or impact numbers).
      { value: 4, suffix: "", label: "Product lines in the Hi Daniel! ecosystem" },
      { value: 7, suffix: "", label: "Feature areas in Hi Daniel! LMS (Beta)" },
      { value: 5, suffix: "", label: "Modules in Dan Platform (Beta)" },
      { value: 2, suffix: "", label: "Interface languages: Vietnamese and English" },
    ],
    trustedBy: "Designed for",
    logos: [
      "Schools",
      "Language centres",
      "IT training centres",
      "Skills centres",
      "Companies",
      "L&D teams",
      "Independent teachers",
      "Training experts",
    ],
  },

  products: {
    eyebrow: "The product family",
    title: "One platform. Four superpowers.",
    subtitle: "Hi Daniel! LMS is in Beta; Live, Studio and Insights are in development.",
    items: [
      {
        key: "lms",
        name: "Hi Daniel! LMS",
        tagline: "All-in-one learning management",
        description:
          "Build courses, organise classes, assign work and follow every learner's progress from one clear dashboard.",
        points: ["Courses, lessons and assignments", "Grading and gradebook", "Progress for every learner"],
      },
      {
        key: "live",
        name: "Hi Daniel! Live",
        tagline: "Live classes that feel alive",
        description:
          "HD video, an interactive whiteboard, breakout rooms and automatic attendance — nothing extra to install.",
        points: ["Collaborative whiteboard", "Recording & auto captions", "Breakout rooms"],
      },
      {
        key: "studio",
        name: "Hi Daniel! Studio",
        tagline: "Author lessons with AI",
        description:
          "Turn an idea into a complete lesson, slide deck and quiz in minutes with your AI co-author.",
        points: ["Quiz question suggestions", "Lesson template library", "Export lessons to files"],
      },
      {
        key: "insights",
        name: "Hi Daniel! Insights",
        tagline: "Learning analytics",
        description:
          "Real-time reports spot learners who need help early and measure the impact of every course.",
        points: ["At-risk learner alerts", "Parent reports", "Leadership dashboards"],
      },
    ],
    learnMore: "Learn more",
    comingSoon: "Coming soon",
  },

  features: {
    roadmapLabel: "On the roadmap",
    eyebrow: "Features",
    title: "Everything you need. Not one click more.",
    items: [
      {
        icon: "bot",
        title: "AI teaching assistant",
        text: "Answers questions, suggests practice and summarises lessons for every learner — always under the teacher's review.",
        roadmap: true,
      },
      {
        icon: "trophy",
        title: "Interactive games",
        text: "Dan Gamification runs games during sessions; badges and leaderboards in the LMS are in development.",
        roadmap: false,
      },
      {
        icon: "check",
        title: "Automatic quiz grading",
        text: "Quizzes are graded on the server as soon as learners submit.",
        roadmap: false,
      },
      {
        icon: "phone",
        title: "Learn anywhere",
        text: "Works right in the browser on phones, tablets and computers.",
        roadmap: false,
      },
      {
        icon: "plug",
        title: "Integrations",
        text: "Connections to popular learning and productivity tools, and single sign-on (SSO).",
        roadmap: true,
      },
      {
        icon: "shield",
        title: "Clear permissions",
        text: "Separate spaces for learners, teachers and administrators; a log of important changes.",
        roadmap: false,
      },
    ],
  },

  courses: {
    eyebrow: "Sample courses",
    title: "Examples of courses you could build.",
    sampleLabel: "Sample course · illustration",
    structure: "Video · Reading · Quiz · Assignment",
    items: [
      { title: "IELTS 7.0+ Bootcamp", summary: "Weekly practice across the four skills, with review quizzes and essays for the teacher to grade.", tag: "English", hue: "flame" },
      { title: "Python for Beginners", summary: "Step-by-step video tutorials and practice work submitted as files.", tag: "Tech", hue: "sky" },
      { title: "Hands-on UI/UX Design", summary: "Small projects per module, with instructor feedback on every submission.", tag: "Design", hue: "mint" },
      { title: "Math Thinking, Grades 6–9", summary: "Short lessons, instantly graded practice and a gradebook per student.", tag: "K-12", hue: "sun" },
      { title: "Digital Marketing 2026", summary: "Real-world cases, curated readings and analysis assignments.", tag: "Business", hue: "violet" },
      { title: "Conversational Japanese N4", summary: "Vocabulary and sentence patterns by topic, with reinforcement quizzes.", tag: "Languages", hue: "sky" },
    ],
    viewAll: "See courses in the LMS",
    viewAllFallback: "Discover Hi Daniel! LMS",
  },

  testimonials: {
    eyebrow: "Use cases",
    title: "Hi Daniel! is built for needs like these.",
    note: "The scenarios below are illustrative; they are not customer reviews.",
    items: [
      { quote: "Teachers want to spend less time setting and grading work, and more time with their students.", name: "School teacher", role: "Illustrative scenario" },
      { quote: "A centre needs to follow each learner's progress without compiling spreadsheets by hand.", name: "Centre manager", role: "Illustrative scenario" },
      { quote: "A company wants new hires to learn processes quickly and to check they have understood.", name: "Training lead", role: "Illustrative scenario" },
      { quote: "A lecturer wants livelier sessions with surveys, polls and interactive games.", name: "Lecturer", role: "Illustrative scenario" },
      { quote: "A learner wants to know how far they have come and what to study next.", name: "Learner", role: "Illustrative scenario" },
      { quote: "A school wants an overview of learning so it can support students in time.", name: "School leader", role: "Illustrative scenario" },
    ],
  },

  pricing: {
    eyebrow: "Pricing",
    title: "Simple, transparent, built for every size.",
    monthly: "Monthly",
    yearly: "Yearly",
    save: "Save 20%",
    perMonth: "/mo",
    popular: "Most popular",
    note: "Indicative pricing during the Beta Demo; no online sign-up or payment yet. Official prices and plans are confirmed with each organisation.",
    plans: [
      {
        name: "Starter",
        desc: "For teachers and small classes",
        monthly: "$0",
        yearly: "$0",
        cta: "Explore solutions",
        href: "/en/solutions/teachers/",
        features: ["Up to 50 learners", "3 courses", "Automatic quiz grading", "Works in mobile browsers"],
      },
      {
        name: "Pro",
        desc: "For growing academies",
        monthly: "$21",
        yearly: "$17",
        cta: "Talk to us",
        href: "/en/contact/#consulting",
        features: ["Unlimited learners", "Hi Daniel! Live (coming soon)", "AI teaching assistant (in development)", "Advanced reports (roadmap)", "Custom domain (by agreement)"],
      },
      {
        name: "Enterprise",
        desc: "For schools and companies",
        monthly: "Custom",
        yearly: "Custom",
        cta: "Contact sales",
        href: "/en/contact/#consulting",
        features: ["Everything in Pro", "SSO & advanced roles (roadmap)", "Private deployment (by agreement)", "Priority support, service terms by contract"],
      },
    ],
  },

  cta: {
    title: "Ready to say “Hi” to a new way of learning?",
    subtitle: "Hi Daniel! is in its Beta Demo phase. Tell us what your organisation needs and we will introduce the right solution.",
    primary: "About the Beta Demo",
    primaryHref: "/en/demo/",
    secondary: "Request a demo",
    secondaryHref: "/en/contact/#demo",
  },

  lmsPage: {
    meta: {
      title: "Hi Daniel! LMS — Learning management system",
      description:
        "Create courses, manage lessons and learners, set assignments, grade them and follow learning progress with Hi Daniel! LMS.",
    },
    eyebrow: "Hi Daniel! LMS",
    title: "Teach, learn and track progress in one place.",
    subtitle:
      "Hi Daniel! LMS helps teachers build courses, set and grade assignments, while learners follow a clear path and see how far they have come.",
    contact: "Talk to us",
    login: "Log in",
    courses: "Browse courses",
    notLive: "Hi Daniel! LMS is in Beta and not open to the public yet. A sign-in button for issued accounts will appear here once the system has a public address.",
    featuresTitle: "What the LMS does today",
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
    note: "Vietnamese interface, with English available. Public sign-up is not open yet.",
    ctaTitle: "Get started with Hi Daniel! LMS",
    ctaOpen: "Open the LMS",
    backHome: "Back to home",
  },

  footer: {
    tagline: "A fresh learning platform for a new generation.",
    socials: [] as { label: "Facebook" | "YouTube" | "TikTok" | "LinkedIn"; href: string }[],
    soon: "Coming soon",
    columns: [
      {
        title: "Product",
        links: [
          { label: "LMS", href: "/en/lms/" },
          { label: "Live" },
          { label: "Studio" },
          { label: "Insights" },
          { label: "On mobile", href: "/en/mobile/" },
        ],
      },
      {
        title: "Solutions",
        links: [
          { label: "Schools", href: "/en/solutions/schools/" },
          { label: "Training centres", href: "/en/solutions/academies/" },
          { label: "Companies", href: "/en/solutions/business/" },
          { label: "Independent teachers", href: "/en/solutions/teachers/" },
          { label: "Beta Demo", href: "/en/demo/" },
        ],
      },
      {
        title: "Resources",
        links: [
          { label: "Blog", href: "/en/blog/" },
          { label: "Help Center", href: "/en/help/" },
          { label: "Webinars", href: "/en/webinars/" },
          { label: "Developers", href: "/en/developers/" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About us", href: "/en/about/" },
          { label: "Careers", href: "/en/careers/" },
          { label: "Contact", href: "/en/contact/" },
          { label: "Press", href: "/en/press/" },
        ],
      },
    ],
    rights: "© 2026 Hi Daniel! All rights reserved.",
    legal: [
      { label: "Terms", href: "/en/terms/" },
      { label: "Privacy", href: "/en/privacy/" },
      { label: "Cookies", href: "/en/cookies/" },
    ],
  },
};

export default en;
