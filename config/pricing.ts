// Hi Daniel! commercial pricing — single source of truth (PRICING-V1.0).
//
// Every price, limit, entitlement and CTA on the website reads from this file: the pricing page,
// the homepage preview and the FAQ. Copy (names, taglines, labels) lives in content/pricing.{vi,en}.ts
// and is keyed by the ids below.
//
// This is marketing configuration, NOT an authorization source: the future Subscription &
// Entitlement Engine (Hi Daniel Core) owns real entitlements. Plain data only (no imports, no enums)
// so Node can load it directly in scripts/pricing.test.mjs.

export const PRICING_VERSION = "PRICING-V1.0";
export const CURRENCY = "VND";

// ---------------------------------------------------------------- Sales switches
/** Nothing is on sale yet (Demo 1A / Closed Beta). While false, every CTA uses its `fallback`. */
export const SALES: {
  checkoutEnabled: boolean;
  registrationEnabled: boolean;
  /** Verified destinations. A launch CTA is shown only when its switch is on AND its URL is set. */
  checkoutUrl: string | null;
  registrationUrl: string | null;
  salesContactUrl: string | null;
} = {
  checkoutEnabled: false,
  registrationEnabled: false,
  checkoutUrl: null,
  registrationUrl: null,
  salesContactUrl: null,
};

// ---------------------------------------------------------------- Availability
export type Availability = "available" | "closedBeta" | "comingSoon" | "planned" | "notVerified";

export type ToolId = "danPlatform" | "danPlay" | "lms" | "insight" | "studio" | "live" | "access";

/** Product readiness as published on the Products page. Update here when a product ships. */
export const AVAILABILITY: Record<ToolId, Availability> = {
  danPlatform: "closedBeta",
  danPlay: "comingSoon", // module inside Dan Platform; waiting for its official source
  lms: "planned",
  insight: "planned", // opens only after the security gates pass
  studio: "comingSoon",
  live: "comingSoon",
  access: "planned", // waiting for its official source
};

/** The five major tools (Dan Platform and Dan PLAY are the platform, not tools). */
export const TOOLS = ["lms", "insight", "studio", "live", "access"] as const satisfies readonly ToolId[];

// ---------------------------------------------------------------- Plans
export type PlanId = "free" | "plus" | "pro" | "ultra";
export const PLAN_IDS = ["free", "plus", "pro", "ultra"] as const satisfies readonly PlanId[];
export const RECOMMENDED_PLAN: PlanId = "pro";

export type CtaRoute = "beta" | "contact";

export type Plan = {
  id: PlanId;
  /** VND per month on monthly billing. */
  monthly: number;
  /** VND per year on yearly billing (pay 10 months, use 12). */
  annual: number;
  cta: {
    /** Copy key used once checkout/registration is open. */
    launch: "startFree" | "choosePlus" | "upgradePro" | "chooseUltra";
    /** Honest destination while nothing is on sale. */
    fallback: CtaRoute;
  };
  /** Benefits shown on the card; `tool` adds that tool's availability pill. */
  benefits: { key: string; tool?: ToolId }[];
};

export const PLANS: Record<PlanId, Plan> = {
  free: {
    id: "free",
    monthly: 0,
    annual: 0,
    cta: { launch: "startFree", fallback: "beta" },
    benefits: [
      { key: "danPlatformBasic", tool: "danPlatform" },
      { key: "classAndLearners", tool: "danPlatform" },
      { key: "assessmentBasic", tool: "danPlatform" },
      { key: "playBasic", tool: "danPlay" },
      { key: "toolsTrial" },
      { key: "smallLimits" },
      { key: "communitySupport" },
    ],
  },
  plus: {
    id: "plus",
    monthly: 149_000,
    annual: 1_490_000,
    cta: { launch: "choosePlus", fallback: "beta" },
    benefits: [
      { key: "everythingFree" },
      { key: "danPlatformStandard", tool: "danPlatform" },
      { key: "importWordExcel", tool: "danPlatform" },
      { key: "playAdvanced", tool: "danPlay" },
      { key: "toolsStandard" },
      { key: "aiCredits1x" },
      { key: "standardSupport" },
    ],
  },
  pro: {
    id: "pro",
    monthly: 349_000,
    annual: 3_490_000,
    cta: { launch: "upgradePro", fallback: "beta" },
    benefits: [
      { key: "everythingPlus" },
      { key: "danPlatformFull", tool: "danPlatform" },
      { key: "playFull", tool: "danPlay" },
      { key: "allFiveTools" },
      { key: "aiCredits3x" },
      { key: "automationAdvanced" },
      { key: "prioritySupport" },
    ],
  },
  ultra: {
    id: "ultra",
    monthly: 549_000,
    annual: 5_490_000,
    cta: { launch: "chooseUltra", fallback: "beta" },
    benefits: [
      { key: "everythingPro" },
      { key: "aiCredits6x" },
      { key: "highestLimits" },
      { key: "accessBatch", tool: "access" },
      { key: "studioExpanded", tool: "studio" },
      { key: "earlyAccess" },
      { key: "priorityHighSupport" },
    ],
  },
};

export const ENTERPRISE = {
  cta: { launch: "contactSales" as const, fallback: "contact" as CtaRoute },
  /** Capabilities the Owner listed; all are direction, not shipped (Unified Identity, SSO, multi-tenancy are not done). */
  capabilities: [
    { key: "multiTeacher", status: "planned" },
    { key: "orgAdmin", status: "planned" },
    { key: "orgRoles", status: "planned" },
    { key: "customLimits", status: "planned" },
    { key: "customAi", status: "planned" },
    { key: "integrations", status: "planned" },
    { key: "orgReports", status: "planned" },
    { key: "onboarding", status: "planned" },
    { key: "contractSupport", status: "planned" },
    { key: "privateDeployment", status: "planned" },
  ] satisfies { key: string; status: Availability }[],
};

// ---------------------------------------------------------------- Homepage preview
/**
 * The few highlights the homepage quick-pricing cards show (readable in 15–30 s). Keys map to
 * content/pricing.*.ts → preview.highlights; `tool` adds that tool's availability pill.
 * Prices, CTAs and statuses still come from PLANS / ENTERPRISE / AVAILABILITY above.
 */
export const PREVIEW_HIGHLIGHTS: Record<PlanId | "enterprise", { key: string; tool?: ToolId }[]> = {
  free: [
    { key: "platformBasic", tool: "danPlatform" },
    { key: "classes", tool: "danPlatform" },
    { key: "onlineTests", tool: "danPlatform" },
    { key: "toolsTrial" },
  ],
  plus: [
    { key: "everythingFree" },
    { key: "platformAdvanced", tool: "danPlatform" },
    { key: "importWordExcel", tool: "danPlatform" },
    { key: "toolsStandard" },
    { key: "aiStandard" },
  ],
  pro: [
    { key: "everythingPlus" },
    { key: "toolsPro" },
    { key: "aiOcr" },
    { key: "reportsAutomation" },
    { key: "resourcesExpanded" },
    { key: "prioritySupport" },
  ],
  ultra: [
    { key: "everythingPro" },
    { key: "aiExpanded" },
    { key: "batch" },
    { key: "storageLarger" },
    { key: "priorityPolicy" },
  ],
  enterprise: [
    { key: "orgSolutions" },
    { key: "multiTeacher" },
    { key: "orgAdmin" },
    { key: "customResources" },
    { key: "onboarding" },
  ],
};

// ---------------------------------------------------------------- Feature comparison
/** Entitlement levels. `tbd`: the Owner has not decided this cell yet — never guess it. */
export type Level =
  | "notIncluded"
  | "included"
  | "trial"
  | "basic"
  | "limited"
  | "standard"
  | "advanced"
  | "full"
  | "aiAdvanced"
  | "aiExpanded"
  | "deep"
  | "expanded"
  | "batch"
  | "community"
  | "priority"
  | "priorityHigh"
  | "byWave"
  | "conditional"
  | "credits1x"
  | "credits3x"
  | "credits6x"
  | "tbd";

type Row = { key: string; availability: Availability; values: Record<PlanId, Level> };
const row = (key: string, availability: Availability, free: Level, plus: Level, pro: Level, ultra: Level): Row => ({
  key,
  availability,
  values: { free, plus, pro, ultra },
});

/** Owner's summary matrix (section V). */
export const SUMMARY: Row[] = [
  row("danPlatform", AVAILABILITY.danPlatform, "basic", "full", "full", "full"),
  row("danPlay", AVAILABILITY.danPlay, "basic", "advanced", "full", "full"),
  row("lms", AVAILABILITY.lms, "trial", "standard", "advanced", "advanced"),
  row("insight", AVAILABILITY.insight, "notIncluded", "basic", "advanced", "deep"),
  row("studio", AVAILABILITY.studio, "trial", "standard", "aiAdvanced", "aiExpanded"),
  row("live", AVAILABILITY.live, "basic", "standard", "advanced", "expanded"),
  row("access", AVAILABILITY.access, "trial", "limited", "standard", "batch"),
  row("automation", "planned", "notIncluded", "basic", "advanced", "deep"),
  row("support", "planned", "community", "standard", "priority", "priorityHigh"),
  row("earlyAccess", "planned", "notIncluded", "notIncluded", "byWave", "conditional"),
];

/** Detailed groups. Cells the Owner has not defined are `tbd` on purpose. */
export const GROUPS: { key: string; rows: Row[] }[] = [
  {
    key: "danPlatform",
    rows: [
      row("classrooms", "closedBeta", "included", "included", "included", "included"),
      row("students", "closedBeta", "included", "included", "included", "included"),
      row("assessment", "closedBeta", "basic", "standard", "full", "full"),
      row("questionBank", "closedBeta", "tbd", "included", "included", "included"),
      row("importWordExcel", "notVerified", "notIncluded", "included", "included", "included"),
      row("rosterImportExport", "notVerified", "notIncluded", "included", "included", "included"),
      row("reports", "closedBeta", "tbd", "standard", "advanced", "advanced"),
      row("polling", "closedBeta", "basic", "full", "full", "full"),
      row("survey", "closedBeta", "basic", "full", "full", "full"),
      row("discussion", "closedBeta", "basic", "full", "full", "full"),
      row("gamification", "closedBeta", "basic", "full", "full", "full"),
      row("danPlay", AVAILABILITY.danPlay, "basic", "advanced", "full", "full"),
    ],
  },
  {
    key: "tools",
    rows: [
      row("lms", AVAILABILITY.lms, "trial", "standard", "advanced", "advanced"),
      row("insight", AVAILABILITY.insight, "notIncluded", "basic", "advanced", "deep"),
      row("studio", AVAILABILITY.studio, "trial", "standard", "aiAdvanced", "aiExpanded"),
      row("live", AVAILABILITY.live, "basic", "standard", "advanced", "expanded"),
      row("access", AVAILABILITY.access, "trial", "limited", "standard", "batch"),
    ],
  },
  {
    key: "ai",
    rows: [
      row("aiCredits", "planned", "trial", "credits1x", "credits3x", "credits6x"),
      row("aiContent", AVAILABILITY.studio, "trial", "standard", "aiAdvanced", "aiExpanded"),
      row("documentProcessing", "planned", "tbd", "tbd", "tbd", "tbd"),
      row("ocr", "planned", "tbd", "tbd", "tbd", "tbd"),
      row("batchProcessing", AVAILABILITY.access, "notIncluded", "notIncluded", "tbd", "batch"),
      row("advancedAnalytics", AVAILABILITY.insight, "notIncluded", "basic", "advanced", "deep"),
      row("workflowAutomation", "planned", "notIncluded", "basic", "advanced", "deep"),
    ],
  },
  {
    key: "support",
    rows: [
      row("support", "planned", "community", "standard", "priority", "priorityHigh"),
      row("earlyAccess", "planned", "notIncluded", "notIncluded", "byWave", "conditional"),
    ],
  },
];

// ---------------------------------------------------------------- Resource limits
/** PROPOSED commercial limits: not yet backed by cost analysis or capacity tests. Not a commitment. */
export const LIMITS_STATUS = "PROPOSED" as const;

export type LimitKey = "teachers" | "activeClasses" | "activeLearners" | "lmsCourses" | "storageGb" | "aiCredits";
export const LIMITS: Record<LimitKey, Record<PlanId, number | "trial">> = {
  teachers: { free: 1, plus: 1, pro: 1, ultra: 1 },
  activeClasses: { free: 3, plus: 20, pro: 100, ultra: 300 },
  /** Monthly active learners — NOT concurrent users. */
  activeLearners: { free: 50, plus: 300, pro: 1_000, ultra: 3_000 },
  lmsCourses: { free: 1, plus: 10, pro: 50, ultra: 200 },
  storageGb: { free: 1, plus: 10, pro: 50, ultra: 150 },
  /** Relative AI allocation (multiple of Plus). No absolute credit amounts are defined yet. */
  aiCredits: { free: "trial", plus: 1, pro: 3, ultra: 6 },
};

// ---------------------------------------------------------------- AI Credits
export const AI_CREDITS = {
  status: "planned" as Availability,
  /** Tools expected to consume credits. */
  usedBy: ["studio", "insight", "access"] as ToolId[],
  /** Planned account UI; none of it exists yet. */
  plannedUi: ["allowance", "used", "remaining", "packs", "history", "notifications"],
};

// ---------------------------------------------------------------- Promotions
/** Founding Members (proposed). Off until the Owner approves the policy and start date. */
export const PROMOTIONS = {
  foundingMembers: {
    enabled: false,
    seats: 100,
    durationMonths: 12,
    /** Discounted monthly prices; never combined with yearly billing. */
    monthly: { plus: 119_000, pro: 279_000, ultra: 439_000 } as Record<Exclude<PlanId, "free">, number>,
    stackableWithAnnual: false,
  },
};

// ---------------------------------------------------------------- Maths & formatting
export type Billing = "monthly" | "yearly";

/** Average monthly cost on yearly billing, rounded to the nearest VND. Display only, never charged monthly. */
export const monthlyEquivalent = (p: Plan) => Math.round(p.annual / 12);
/** What yearly billing saves versus twelve monthly payments. */
export const annualSavings = (p: Plan) => p.monthly * 12 - p.annual;
/** Yearly discount in percent, one decimal (16.7). */
export const annualSavingsPercent = () => {
  const p = PLANS.plus;
  return Math.round((annualSavings(p) / (p.monthly * 12)) * 1000) / 10;
};

/** "149.000 VND" in every locale: prices are VND only, no regional pricing yet. */
export const formatVnd = (n: number) => `${new Intl.NumberFormat("vi-VN").format(n)} ${CURRENCY}`;
export const formatNumber = (n: number) => new Intl.NumberFormat("vi-VN").format(n);
export const formatPercent = (n: number, locale: "vi" | "en") => `${locale === "vi" ? String(n).replace(".", ",") : n}%`;
