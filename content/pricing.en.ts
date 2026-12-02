// Pricing page copy (English). Same keys as pricing.vi.ts (enforced by the PricingCopy type and
// scripts/pricing.test.mjs). Figures come from config/pricing.ts through {…} variables.
import type { PricingCopy } from "./pricing.vi";

export const pricingEn: PricingCopy = {
  meta: {
    title: "Pricing — Hi Daniel!",
    description:
      "Proposed Hi Daniel! pricing: Free, Plus, Pro, Ultra and Enterprise. One subscription, one education ecosystem. Plans are not on sale during the Closed Beta.",
  },

  hero: {
    eyebrow: "Pricing",
    title: "One subscription. One education ecosystem.",
    subtitle: "Dan Platform and the five major Hi Daniel! tools in a single subscription, sized to the way you teach.",
    notice:
      "These are proposed prices for the commercial release. Hi Daniel! is in Closed Beta: plans are not on sale and no payments are taken.",
  },

  billing: {
    label: "Billing cycle",
    monthly: "Monthly",
    yearly: "Yearly",
    save: "Save {percent} with yearly billing",
    hint: "Yearly billing: pay for 10 months, use 12.",
  },

  card: {
    recommended: "Recommended",
    audience: "Best for",
    perMonth: "/month",
    perYear: "/year",
    billedMonthly: "Billed every month",
    billedYearly: "Billed once a year",
    equivalent: "Averages {equivalent}/month · save {savings}",
    freeForever: "No charge",
    notOnSale: "Not on sale yet",
    benefitsTitle: "Key benefits",
  },

  plans: {
    free: {
      name: "Free",
      motto: "Get Started",
      tagline: "Start your digital teaching journey.",
      audience: "Teachers new to the platform, teacher-training students, tutors and anyone trying Hi Daniel!",
    },
    plus: {
      name: "Plus",
      motto: "Teach Smarter",
      tagline: "Teach smarter. Save time.",
      audience: "Teachers, professional tutors, independent instructors and small training classes.",
    },
    pro: {
      name: "Pro",
      motto: "Teach Professionally",
      tagline: "Take your teaching to a professional level.",
      audience: "Professional teachers, university lecturers, education creators and anyone running many classes.",
    },
    ultra: {
      name: "Ultra",
      motto: "Unlock Your Potential",
      tagline: "Maximum productivity with the whole ecosystem.",
      audience: "Education experts, course creators and high-volume trainers who use AI every day.",
    },
  },

  benefits: {
    danPlatformBasic: "Dan Platform basics",
    classAndLearners: "Class and learner management",
    assessmentBasic: "Basic online assessment",
    playBasic: "Dan PLAY basics",
    toolsTrial: "Try the released major tools",
    smallLimits: "Small resource limits",
    communitySupport: "Guides and community support",
    everythingFree: "Everything in Free",
    danPlatformStandard: "Dan Platform with all standard workflows",
    importWordExcel: "Word/Excel question import, learner roster import/export",
    playAdvanced: "Dan PLAY advanced",
    toolsStandard: "LMS, Live, Studio standard · Insight basic · Access limited",
    aiCredits1x: "Standard AI Credits (1x)",
    standardSupport: "Standard technical support",
    everythingPlus: "Everything in Plus",
    danPlatformFull: "Full Dan Platform",
    playFull: "Full Dan PLAY",
    allFiveTools: "All five major tools once released, at advanced level",
    aiCredits3x: "3× the AI Credits of Plus",
    automationAdvanced: "Advanced automation and in-depth analytics",
    prioritySupport: "Priority support",
    everythingPro: "Everything in Pro",
    aiCredits6x: "6× the AI Credits of Plus",
    highestLimits: "Highest resource limits for individuals",
    accessBatch: "Hi Daniel! Access batch processing",
    studioExpanded: "Hi Daniel! Studio with expanded AI limits",
    earlyAccess: "Early access to eligible Beta features",
    priorityHighSupport: "High-priority technical support",
  },

  cta: {
    startFree: "Get Started Free",
    choosePlus: "Choose Plus",
    upgradePro: "Upgrade to Pro",
    chooseUltra: "Choose Ultra",
    contactSales: "Contact Sales",
    beta: "Learn about the Closed Beta",
    contact: "See the Contact page",
  },

  status: {
    available: "Available",
    closedBeta: "Closed Beta",
    comingSoon: "Coming soon",
    planned: "Planned",
    notVerified: "Not verified",
  },
  statusLegend: {
    available: "Open to users within the published scope.",
    closedBeta: "In a controlled trial with invited groups.",
    comingSoon: "Being finished; not open to users yet.",
    planned: "On the roadmap; no trial version yet.",
    notVerified: "Part of the plan design but not yet verified on the live system.",
  },

  ecosystem: {
    eyebrow: "In every plan",
    title: "One platform. Five major tools.",
    subtitle: "Each part carries its own status label: a benefit is usable only once that part has been released.",
    platformName: "Dan Platform",
    platformText: "The core platform for managing and running training, included in every plan.",
    platformModules: [
      "Classroom management",
      "Learner management",
      "Assessment and evaluation",
      "Question bank",
      "Reflection assignments",
      "Polling",
      "Survey",
      "Discussion",
      "Gamification",
    ],
    playName: "Dan PLAY",
    playText: "Learning through interactive games — a module inside Dan Platform.",
    tools: {
      lms: { name: "Hi Daniel! LMS", text: "Courses, lessons, assignments and progress tracking." },
      insight: { name: "Hi Daniel! Insight", text: "Learning analytics; opens only after the data-security gates pass." },
      studio: { name: "Hi Daniel! Studio", text: "AI-assisted content creation, starting with multiple-choice questions." },
      live: { name: "Hi Daniel! Live", text: "Link-based online lessons with real-time interaction." },
      access: { name: "Hi Daniel! Access", text: "AI-powered exam grading. Waiting for its official release." },
    },
  },

  compare: {
    eyebrow: "Compare",
    title: "Compare plans in detail.",
    subtitle: "Benefit levels under the proposed pricing. “To be decided” marks items that are not finalised yet.",
    summary: "Overview",
    feature: "Item",
    groups: {
      danPlatform: "Dan Platform",
      tools: "Learning tools",
      ai: "AI and productivity",
      support: "Support",
    },
    rows: {
      danPlatform: "Dan Platform",
      danPlay: "Dan PLAY",
      lms: "Hi Daniel! LMS",
      insight: "Hi Daniel! Insight",
      studio: "Hi Daniel! Studio",
      live: "Hi Daniel! Live",
      access: "Hi Daniel! Access",
      automation: "Automation",
      support: "Support",
      earlyAccess: "Early access",
      classrooms: "Classroom management",
      students: "Learner management",
      assessment: "Online assessment",
      questionBank: "Question bank",
      importWordExcel: "Word/Excel question import",
      rosterImportExport: "Learner roster import/export",
      reports: "Reports",
      polling: "Polling",
      survey: "Survey",
      discussion: "Discussion",
      gamification: "Gamification",
      aiCredits: "AI Credits",
      aiContent: "AI-assisted content creation",
      documentProcessing: "Document processing",
      ocr: "OCR",
      batchProcessing: "Batch processing",
      advancedAnalytics: "Advanced analytics",
      workflowAutomation: "Workflow automation",
    },
    levels: {
      notIncluded: "Not included",
      included: "Included",
      trial: "Trial",
      basic: "Basic",
      limited: "Limited",
      standard: "Standard",
      advanced: "Advanced",
      full: "Full",
      aiAdvanced: "Advanced AI",
      aiExpanded: "Expanded AI",
      deep: "In-depth",
      expanded: "Expanded",
      batch: "Batch processing",
      community: "Community",
      priority: "Priority",
      priorityHigh: "High priority",
      byWave: "By wave",
      conditional: "Conditional",
      credits1x: "1x",
      credits3x: "3x",
      credits6x: "6x",
      tbd: "To be decided",
    },
    legend: "“Trial”: limited try-out. “Limited”: lower usage limits than the plan above. “By wave” / “Conditional”: depends on each trial programme.",
  },

  limits: {
    eyebrow: "Limits",
    title: "Resource limits.",
    badge: "Proposed — not a commitment",
    subtitle:
      "Proposed commercial configuration, not yet validated by operating-cost analysis or load tests. It may change before plans go on sale.",
    rows: {
      teachers: "Primary teachers",
      activeClasses: "Active classes",
      activeLearners: "Monthly active learners",
      lmsCourses: "LMS courses",
      storageGb: "Storage",
      aiCredits: "AI Credits (relative)",
    },
    trial: "Trial",
    gb: "GB",
    notes: [
      "Monthly active learners counts learners active during the month, not people connected at the same time.",
      "Limits for PLAY and Live sessions will be published only after load-test results.",
      "No plan includes unlimited storage.",
    ],
  },

  ai: {
    eyebrow: "Hi Daniel! AI Credits",
    title: "One AI allowance — across the whole ecosystem.",
    subtitle:
      "AI Credits are planned as one shared allowance for AI features in Studio, Insight, Access and AI capabilities released later. The Credits system is not live yet.",
    usedByTitle: "Planned for",
    laterTools: "AI features released later",
    scaleTitle: "Allowance by plan",
    scale: { free: "Trial", plus: "1x", pro: "3x", ultra: "6x", enterprise: "Custom" },
    enterprise: "Enterprise",
    plannedTitle: "Planned for your account",
    plannedUi: {
      allowance: "Monthly AI allowance",
      used: "Credits used",
      remaining: "Credits remaining",
      packs: "Additional credit packs",
      history: "Usage history",
      notifications: "Alerts before you run out",
    },
    notes: [
      "Exact credit amounts per plan and what one Credit covers will be published when the system is ready.",
      "No plan includes unlimited AI.",
      "Prices for additional credit packs have not been published.",
    ],
  },

  founding: {
    eyebrow: "Launch offer",
    title: "Hi Daniel! Founding Members",
    subtitle: "For the first {seats} paying customers, for the first {months} months after sign-up.",
    plan: "Plan",
    standard: "Standard price",
    founding: "Founding Member price",
    notes: [
      "Not a lifetime price: the standard price applies after {months} months.",
      "Cannot be combined with the yearly billing discount.",
    ],
  },

  enterprise: {
    eyebrow: "Enterprise",
    title: "Built for organizations.",
    subtitle:
      "For schools, academies, universities, training centres and companies. Quoted by scale; there is no list price.",
    capabilitiesTitle: "Direction for organizations",
    capabilities: {
      multiTeacher: "Multiple teacher accounts",
      orgAdmin: "Central organization administration",
      orgRoles: "Organization-level permissions",
      customLimits: "Custom resource limits",
      customAi: "AI Credits sized to your needs",
      integrations: "System integrations",
      orgReports: "Organization-level reports",
      onboarding: "Implementation consulting",
      contractSupport: "Contract-based support terms",
      privateDeployment: "Private deployment where feasible",
    },
    note: "These capabilities are in preparation (unified identity, SSO and multi-tenancy are not finished). The official sales channel will be published on the Contact page.",
  },

  faq: {
    eyebrow: "FAQ",
    title: "Questions about plans and billing.",
    items: [
      {
        q: "Which tools make up Hi Daniel!?",
        a: "Hi Daniel! is Dan Platform (the core platform for managing and running training) plus five major tools: Hi Daniel! LMS, Insight, Studio, Live and Access. Each part has its own status label on this page and on the Products page.",
      },
      {
        q: "Is Dan PLAY part of Dan Platform?",
        a: "Yes. Dan PLAY is a module inside Dan Platform, not a separate tool. It is currently being finished.",
      },
      {
        q: "How do Plus, Pro and Ultra differ?",
        a: "Plus ({plus.monthly}/month) is for teachers and tutors who need the full standard workflows. Pro ({pro.monthly}/month) is the recommended plan, with advanced levels for all five tools and 3× the AI Credits of Plus. Ultra ({ultra.monthly}/month) has 6× the AI Credits of Plus and the highest limits for individuals.",
      },
      {
        q: "Do learners need to buy a subscription?",
        a: "These plans are for people who teach and for organizations. A learner-specific policy has not been published.",
      },
      {
        q: "How do AI Credits work?",
        a: "AI Credits are one shared AI allowance for AI features in Studio, Insight and Access. Free includes trial credits, Plus 1x, Pro 3x, Ultra 6x and Enterprise a custom amount. Exact amounts and what one Credit covers have not been published; the Credits system is not live yet.",
      },
      {
        q: "Can I buy additional AI Credits?",
        a: "Additional credit packs are planned, but their prices and launch date have not been published.",
      },
      {
        q: "How much does yearly billing save?",
        a: "Yearly billing means paying for 10 months and using 12 — about {percent} off. For Pro: {pro.annual}/year instead of {pro.twelve} paid monthly, a saving of {pro.savings}.",
      },
      {
        q: "Can I upgrade or downgrade my plan?",
        a: "Plan changes will be supported once plans go on sale. The detailed rules (when a change applies, how differences are handled) have not been published.",
      },
      {
        q: "What happens to my data when my subscription ends?",
        a: "The data policy for expired or downgraded plans is being finalised and will be published before plans go on sale.",
      },
      {
        q: "Which plan suits an individual teacher?",
        a: "Plus suits teachers and tutors who need the standard workflows; Pro suits you if you run many classes or use AI and analytics often. Free lets you get familiar first.",
      },
      {
        q: "Which plan suits schools and organizations?",
        a: "Enterprise, with multiple teacher accounts, central administration and custom limits. These capabilities are in preparation; the Contact page will list the sales channel once published.",
      },
      {
        q: "Are tools in Closed Beta already included?",
        a: "A plan includes a tool only once that tool is released. Tools in Closed Beta are open to invited groups only and are not charged for.",
      },
      {
        q: "When can I use the upcoming tools?",
        a: "Release timing for each tool will be posted on the Products page. There is no official release schedule yet.",
      },
      {
        q: "Which payment methods does Hi Daniel! accept?",
        a: "Hi Daniel! does not take payments yet. Payment methods will be announced when plans go on sale.",
      },
      {
        q: "Where can I get support?",
        a: "The official support channels will be published on the Contact page. Please do not use channels that are not published on this website.",
      },
    ],
  },

  final: {
    title: "One subscription — one education ecosystem.",
    subtitle: "Plans go on sale after the Closed Beta. Learn about the Beta programme to try Hi Daniel! early.",
  },

  preview: {
    link: "See full pricing and plan comparison",
  },
};
