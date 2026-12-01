// English content for the solution, company, resource, Beta Demo and legal pages.
// Mirrors content/pages/vi.ts (same order, same meaning). Honesty rules: see content/pages/types.ts.
import type { SitePages } from "./types";

const UPDATED = "2026-12-01";

const en: SitePages = {
  ui: {
    home: "Home",
    breadcrumbLabel: "Breadcrumb",
    status: { available: "Available", beta: "Beta", roadmap: "On the roadmap" },
    draftTitle: "DRAFT — PENDING OWNER AND LEGAL REVIEW",
    draftText:
      "This text is a draft for reference only and is not yet a binding commitment by Hi Daniel!. Legal-entity details, data-retention periods and the official contact channel will be added once approved.",
    onThisPage: "On this page",
    lastUpdated: "Last updated",
    learnMore: "Learn more",
  },

  solutions: {
    meta: {
      title: "Solutions — Hi Daniel!",
      description:
        "Hi Daniel! for schools, training centres, companies and independent teachers: courses, assignments, grading, progress tracking and classroom engagement.",
    },
    crumb: "Solutions",
    hero: {
      eyebrow: "Solutions",
      title: "One ecosystem, many ways to teach and learn.",
      lead:
        "Every organisation runs its teaching differently. Pick the group closest to yours to see what Hi Daniel! supports today and where it is heading.",
      status:
        "Hi Daniel! is in its Beta Demo phase. On every page, features that exist are labelled “Beta” and features still in development are labelled “On the roadmap”.",
    },
    blocks: [
      {
        type: "cards",
        title: "Who are you looking for a solution for?",
        columns: 2,
        items: [
          {
            icon: "school",
            title: "Schools",
            text: "Run classes, learning materials, assignments and assessment on one platform, and help teachers and leaders see learning progress.",
            href: "/en/solutions/schools/",
            linkLabel: "Solutions for schools",
          },
          {
            icon: "building",
            title: "Training centres",
            text: "Manage programmes, classes and learners; teach online or blended; follow progress and results for every course.",
            href: "/en/solutions/academies/",
            linkLabel: "Solutions for training centres",
          },
          {
            icon: "briefcase",
            title: "Companies",
            text: "Internal training, employee onboarding, knowledge checks, surveys and engagement during training sessions.",
            href: "/en/solutions/business/",
            linkLabel: "Solutions for companies",
          },
          {
            icon: "teacher",
            title: "Independent teachers and trainers",
            text: "Build courses, set and grade assignments and stay connected with learners — without a technical team of your own.",
            href: "/en/solutions/teachers/",
            linkLabel: "Solutions for teachers",
          },
        ],
      },
      {
        type: "cards",
        title: "The building blocks of the ecosystem",
        intro: "Every solution combines the components below. Their status is stated so you know what can be demonstrated today.",
        columns: 3,
        items: [
          {
            icon: "book",
            title: "Hi Daniel! LMS",
            text: "Courses, lessons, learners, assignments, grading and progress tracking.",
            status: "beta",
            href: "/en/lms/",
          },
          {
            icon: "survey",
            title: "Dan Platform",
            text: "Training management, surveys, polls, discussions and interactive games.",
            status: "beta",
          },
          {
            icon: "video",
            title: "Hi Daniel! Live",
            text: "Online classes with a whiteboard and breakout rooms.",
            status: "roadmap",
          },
          {
            icon: "sparkles",
            title: "Hi Daniel! Studio",
            text: "Lesson and question authoring with AI assistance.",
            status: "roadmap",
          },
          {
            icon: "chart",
            title: "Hi Daniel! Insights",
            text: "Learning reports and analytics.",
            status: "roadmap",
          },
          {
            icon: "phone",
            title: "On mobile devices",
            text: "Use it in the browser on phones and tablets.",
            status: "available",
            href: "/en/mobile/",
          },
        ],
      },
      {
        type: "cta",
        title: "Not sure which solution fits?",
        text: "Tell us about your organisation. We will show you what Hi Daniel! can demonstrate during the Beta.",
        actions: [
          { label: "Talk to us", href: "/en/contact/#consulting", variant: "primary" },
          { label: "About the Beta Demo", href: "/en/demo/" },
        ],
      },
    ],
  },

  solutionPages: {
    schools: {
      meta: {
        title: "Solutions for schools — Hi Daniel!",
        description:
          "Hi Daniel! helps schools run classes, learning materials, assignments and assessment on one platform, follow student progress and go digital step by step.",
      },
      crumb: "Schools",
      hero: {
        eyebrow: "Solutions · Schools",
        title: "Digital classrooms, one solid step at a time.",
        lead:
          "Schools need one place where teachers organise materials, set work, grade it and follow progress — without adding to their workload. Hi Daniel! is designed to start from what teachers already do every day.",
        actions: [
          { label: "Request a demo", href: "/en/contact/#demo", variant: "primary" },
          { label: "See Hi Daniel! LMS", href: "/en/lms/" },
        ],
      },
      blocks: [
        {
          type: "cards",
          eyebrow: "Challenges",
          title: "What schools commonly face",
          columns: 3,
          items: [
            {
              icon: "layers",
              title: "Scattered materials",
              text: "Slides, documents and assignments live in email, chat groups and personal drives — hard to find again and hard to share across classes.",
            },
            {
              icon: "clipboard",
              title: "Grading takes time",
              text: "Collecting work, grading, recording marks and giving feedback to every student fills most of a teacher's time outside class.",
            },
            {
              icon: "eye",
              title: "Progress is hard to see",
              text: "Form teachers and departments rarely know which students are falling behind until test results arrive.",
            },
            {
              icon: "refresh",
              title: "Fragmented digital efforts",
              text: "Each teacher uses a different tool; data does not connect, so overall impact is hard to judge.",
            },
            {
              icon: "users",
              title: "Different levels of readiness",
              text: "Not every teacher is comfortable with digital tools; a solution has to be easy and roll out in stages.",
            },
            {
              icon: "shield",
              title: "Student data must be protected",
              text: "Information about students — many of them minors — requires clear permissions and careful handling.",
            },
          ],
        },
        {
          type: "cards",
          eyebrow: "How Hi Daniel! helps",
          title: "What schools can use",
          intro: "Features labelled “Beta” exist in Hi Daniel! LMS or Dan Platform and can be demonstrated. Items “On the roadmap” are not ready yet.",
          columns: 3,
          items: [
            {
              icon: "book",
              title: "Classes and learning materials",
              text: "Create courses per subject or grade, split into modules and lessons: video, reading, quiz, assignment. Attach materials only enrolled students can download.",
              status: "beta",
            },
            {
              icon: "clipboard",
              title: "Assignments and assessment",
              text: "Students submit text or a file; teachers grade and leave feedback. Quizzes are graded as soon as they are submitted.",
              status: "beta",
            },
            {
              icon: "chart",
              title: "Progress tracking",
              text: "Students see their progress per course and what to study next; teachers get a gradebook per student for the courses they run.",
              status: "beta",
            },
            {
              icon: "survey",
              title: "Engagement during class",
              text: "Surveys, quick polls, group discussions and interactive games through the Dan Platform modules.",
              status: "beta",
            },
            {
              icon: "key",
              title: "Role-based access",
              text: "Separate spaces for students, teachers and administrators; administrators grant or revoke access, with a log of important changes.",
              status: "beta",
            },
            {
              icon: "chart",
              title: "School-wide analytics",
              text: "Consolidated reports for departments and school leaders, with early alerts for students who need support (Hi Daniel! Insights).",
              status: "roadmap",
            },
            {
              icon: "sparkles",
              title: "AI for teaching and learning",
              text: "Question suggestions, help preparing materials and answers for students — always reviewed by the teacher (Hi Daniel! Studio).",
              status: "roadmap",
            },
            {
              icon: "video",
              title: "Online classes",
              text: "Teach online with a whiteboard and breakout rooms for remote or catch-up sessions (Hi Daniel! Live).",
              status: "roadmap",
            },
          ],
        },
        {
          type: "split",
          eyebrow: "Use case",
          title: "A school week with Hi Daniel!",
          paragraphs: [
            "At the start of the week, the subject teacher posts the lesson and worksheet to the class course. Students watch the video, read the materials and take a short quiz at home; quiz results appear straight away so they can check themselves.",
            "In class, the teacher uses a quick poll to see how well everyone understood before moving on. At the end of the week, the teacher grades the written work students submitted, adds comments and checks the gradebook to see who needs extra help.",
          ],
          points: [
            "Revision and self-checks at home with instantly graded quizzes.",
            "Flipped classroom: watch the lesson first, discuss in class.",
            "Project work submitted as files, graded and commented online.",
            "Surveys of students or parents about a school activity.",
          ],
        },
        {
          type: "steps",
          eyebrow: "Rollout path",
          title: "Start small, grow when ready",
          intro: "The suggested path below is adjusted to each school's size and readiness.",
          items: [
            { title: "Understand needs", text: "Talk with school leaders and departments about goals, grades and subjects to start with." },
            { title: "Demo and trial", text: "Demonstrate the Beta features to a core group of teachers using sample data." },
            { title: "Controlled pilot", text: "Use it with a few classes on issued accounts and gather feedback from teachers and students." },
            { title: "Review and expand", text: "Review the pilot together with the school before deciding to expand." },
          ],
        },
        {
          type: "faq",
          title: "Frequently asked questions",
          items: [
            {
              q: "Can my school use Hi Daniel! right now?",
              a: "Hi Daniel! is in its Beta Demo phase and public sign-up is not open. Schools can contact us for a demonstration; pilots are discussed individually.",
            },
            {
              q: "How tech-savvy do teachers need to be?",
              a: "If teachers already prepare documents on a computer and use a web browser, they can start with the basics: create lessons, set work and grade it.",
            },
            {
              q: "Do students need to install an app?",
              a: "No. Hi Daniel! is currently used in a web browser on computers, tablets and phones. There is no app on the App Store or Google Play yet.",
            },
            {
              q: "How is student data handled?",
              a: "Access is separated by role: student, teacher and administrator. The official privacy policy is being finalised; data-processing terms will be agreed with the school before a pilot.",
            },
            {
              q: "Does Hi Daniel! replace our existing school management software?",
              a: "Hi Daniel! focuses on teaching, learning and assessment. Connecting to a school's existing management systems is on the roadmap and not an available feature.",
            },
          ],
        },
        {
          type: "cta",
          title: "Let's build your school's digital classroom together.",
          actions: [
            { label: "Request a demo", href: "/en/contact/#demo", variant: "primary" },
            { label: "About the Beta Demo", href: "/en/demo/" },
          ],
        },
      ],
    },

    academies: {
      meta: {
        title: "Solutions for training centres — Hi Daniel!",
        description:
          "Manage programmes, classes and learners; run online and blended training; follow progress and assess results with Hi Daniel!.",
      },
      crumb: "Training centres",
      hero: {
        eyebrow: "Solutions · Training centres",
        title: "Run your centre leaner. See learners progress clearer.",
        lead:
          "Language, IT and skills centres all juggle many courses, classes and learners at once. Hi Daniel! brings programmes, materials, assignments and progress into one place so your team can focus on teaching quality.",
        actions: [
          { label: "Talk to us", href: "/en/contact/#consulting", variant: "primary" },
          { label: "See indicative pricing", href: "/en/#pricing" },
        ],
      },
      blocks: [
        {
          type: "cards",
          eyebrow: "How Hi Daniel! helps",
          title: "From programme to learning results",
          columns: 3,
          items: [
            {
              icon: "layers",
              title: "Programme management",
              text: "Build courses with a description, cover image, level and a price or free access; keep drafts, publish, or archive when a course ends.",
              status: "beta",
            },
            {
              icon: "users",
              title: "Learner management",
              text: "Learners enrol in free courses themselves; administrators grant or revoke access per person for paid courses.",
              status: "beta",
            },
            {
              icon: "book",
              title: "Learning materials",
              text: "Split courses into modules and lessons with video, reading, quizzes and assignments; reorder them and attach materials.",
              status: "beta",
            },
            {
              icon: "chart",
              title: "Progress tracking",
              text: "Every learner sees completed lessons and what to study next; teachers follow the gradebook of their courses.",
              status: "beta",
            },
            {
              icon: "clipboard",
              title: "Assessing results",
              text: "Quizzes are graded instantly; text or file assignments are graded and commented by teachers.",
              status: "beta",
            },
            {
              icon: "game",
              title: "Classroom engagement",
              text: "Polls, group discussions and interactive games during sessions with Dan Platform.",
              status: "beta",
            },
            {
              icon: "video",
              title: "Online and blended training",
              text: "Built-in online classes combined with self-study materials in the LMS (Hi Daniel! Live).",
              status: "roadmap",
            },
            {
              icon: "chart",
              title: "Centre operations reports",
              text: "Completion rates, results per class and alerts for learners at risk of dropping out (Hi Daniel! Insights).",
              status: "roadmap",
            },
            {
              icon: "sparkles",
              title: "AI-assisted materials",
              text: "Practice-question suggestions by topic and level, edited by the teacher before use (Hi Daniel! Studio).",
              status: "roadmap",
            },
          ],
        },
        {
          type: "cards",
          eyebrow: "Use cases",
          title: "Fits many kinds of centres",
          columns: 3,
          items: [
            {
              icon: "globe",
              title: "Language centres",
              text: "Listening, reading and vocabulary posted per session; instantly graded review quizzes; writing submitted as text for teachers to correct and comment on.",
            },
            {
              icon: "code",
              title: "IT and coding centres",
              text: "Step-by-step video tutorials, attached materials and practice work submitted as files; teachers grade and comment on each submission.",
            },
            {
              icon: "lightbulb",
              title: "Skills centres",
              text: "Learners review content before class; sessions use polls and group discussions to practise and share perspectives.",
            },
          ],
        },
        {
          type: "steps",
          eyebrow: "Adoption path",
          title: "Bringing Hi Daniel! into your centre",
          items: [
            { title: "Pick a pilot course", text: "Start with a course that has many learners and materials already prepared." },
            { title: "Digitise materials", text: "Move the pilot course's lessons, materials and assignments into the LMS by module and lesson." },
            { title: "Run it and listen", text: "Teachers set and grade work; the centre collects learner feedback." },
            { title: "Scale up", text: "Apply the proven process to other courses and branches." },
          ],
        },
        {
          type: "faq",
          title: "Frequently asked questions",
          items: [
            {
              q: "Can centres collect tuition online through Hi Daniel!?",
              a: "Not yet. Courses can be marked as paid or free, but online payment is not open. Access to paid courses is granted by an administrator.",
            },
            {
              q: "Are the prices on the website official?",
              a: "Pricing is indicative during the Beta Demo. Official prices and plans are confirmed when we agree terms with each organisation.",
            },
            {
              q: "Can learners create their own accounts?",
              a: "During the Beta, Hi Daniel! has not opened public sign-up. Accounts are issued to organisations taking part in the pilot.",
            },
            {
              q: "Can one teacher run several courses?",
              a: "Yes. The teaching area lists the courses a teacher runs, a gradebook per learner and a grading page for each course.",
            },
          ],
        },
        {
          type: "cta",
          title: "Tell us about your centre.",
          actions: [
            { label: "Talk to us", href: "/en/contact/#consulting", variant: "primary" },
            { label: "About the Beta Demo", href: "/en/demo/" },
          ],
        },
      ],
    },

    business: {
      meta: {
        title: "Training solutions for companies — Hi Daniel!",
        description:
          "Internal training, onboarding, product and process training, knowledge checks, surveys and engagement during training sessions with Hi Daniel!.",
      },
      crumb: "Companies",
      hero: {
        eyebrow: "Solutions · Companies",
        title: "Continuous internal training that is measurable and human.",
        lead:
          "New hires need to settle in quickly and teams need regular updates on products and processes. Hi Daniel! helps L&D teams organise content, check understanding and listen to learners on one platform.",
        actions: [
          { label: "Talk to us", href: "/en/contact/#consulting", variant: "primary" },
          { label: "Request a demo", href: "/en/contact/#demo" },
        ],
      },
      blocks: [
        {
          type: "cards",
          eyebrow: "Training needs",
          title: "Programmes a company can run",
          columns: 3,
          items: [
            {
              icon: "rocket",
              title: "Employee onboarding",
              text: "An induction path covering the company, culture, policies and tools, with a short check after each part.",
            },
            {
              icon: "book",
              title: "Product knowledge",
              text: "Courses for sales and customer-care teams, updated whenever the product changes.",
            },
            {
              icon: "clipboard",
              title: "Processes and operations",
              text: "Step-by-step guides with attached documents to standardise how work is done across branches.",
            },
            {
              icon: "check",
              title: "Knowledge checks",
              text: "Instantly graded quizzes and scenario assignments for the trainer to assess and comment on.",
            },
            {
              icon: "survey",
              title: "Surveys and feedback",
              text: "Collect feedback after each programme or survey departments about their training needs.",
            },
            {
              icon: "message",
              title: "Engagement in sessions",
              text: "Quick polls, group discussions and games make in-person training livelier.",
            },
          ],
        },
        {
          type: "cards",
          eyebrow: "How Hi Daniel! helps",
          title: "Tools for the L&D team",
          columns: 3,
          items: [
            {
              icon: "layers",
              title: "Courses and lessons",
              text: "Video, reading, quizzes and assignments per module; materials only enrolled people can download.",
              status: "beta",
            },
            {
              icon: "key",
              title: "Per-person access",
              text: "Administrators grant or revoke access to each course for each employee, with a log of important changes.",
              status: "beta",
            },
            {
              icon: "chart",
              title: "Progress and gradebook",
              text: "Learners see their own progress; trainers see the gradebook per learner for each course.",
              status: "beta",
            },
            {
              icon: "survey",
              title: "Dan Survey and Dan Polling",
              text: "Design, publish and summarise surveys; run polls and quick questions in real time.",
              status: "beta",
            },
            {
              icon: "game",
              title: "Dan Discussion and Dan Gamification",
              text: "Group discussions, opinion summaries and interactive games during training.",
              status: "beta",
            },
            {
              icon: "lock",
              title: "Single sign-on (SSO)",
              text: "Sign in with company accounts and advanced permissions.",
              status: "roadmap",
            },
            {
              icon: "file",
              title: "Knowledge management",
              text: "A searchable knowledge library linked to each role's learning path.",
              status: "roadmap",
            },
            {
              icon: "chart",
              title: "Training impact reports",
              text: "Reports per department and programme, with alerts for mandatory training not yet completed (Hi Daniel! Insights).",
              status: "roadmap",
            },
            {
              icon: "sparkles",
              title: "AI assistant for learners",
              text: "Answers based on approved internal documents (Hi Daniel! Studio).",
              status: "roadmap",
            },
          ],
        },
        {
          type: "split",
          eyebrow: "Real-world scenario",
          title: "A new employee's first week",
          paragraphs: [
            "On day one, the new hire receives an account and finds an “Induction” course already assigned. Each part — the company, internal rules, work tools — ends with a few quiz questions to check understanding.",
            "At the end of the week, HR runs a meet-up, uses a quick poll to find out what new joiners are still unsure about, then sends a short survey to improve the programme for the next intake.",
          ],
          points: [
            "Continuous training: update courses when processes or products change.",
            "Regular checks on mandatory knowledge such as safety or internal policies.",
            "Gather employee views before and after each programme.",
          ],
        },
        {
          type: "faq",
          title: "Frequently asked questions",
          items: [
            {
              q: "Can a company run Hi Daniel! on its own infrastructure?",
              a: "Private deployment is discussed case by case; it is not an available plan during the Beta.",
            },
            {
              q: "Does it integrate with HR systems or company accounts?",
              a: "Single sign-on (SSO) and HR-system integration are on the roadmap. Accounts are currently issued directly in Hi Daniel!.",
            },
            {
              q: "Can we use Dan Platform for in-person training sessions?",
              a: "Dan Platform supports surveys, polls, discussions and interactive games. Using it during the Beta requires an issued account.",
            },
          ],
        },
        {
          type: "cta",
          title: "Build your internal training programme with Hi Daniel!.",
          actions: [
            { label: "Talk to us", href: "/en/contact/#consulting", variant: "primary" },
            { label: "Read the blog", href: "/en/blog/" },
          ],
        },
      ],
    },

    teachers: {
      meta: {
        title: "Solutions for independent teachers and trainers — Hi Daniel!",
        description:
          "Build learning materials, design lessons, run classes, grow courses and engage learners with Hi Daniel!.",
      },
      crumb: "Independent teachers",
      hero: {
        eyebrow: "Solutions · Teachers and trainers",
        title: "Focus on teaching. Let Hi Daniel! handle the rest.",
        lead:
          "Tutors, freelance lecturers and training experts usually do everything themselves: prepare lessons, manage classes, grade work, remind learners. Hi Daniel! gives you a tidy online classroom without a technical team.",
        actions: [
          { label: "Get in touch", href: "/en/contact/#consulting", variant: "primary" },
          { label: "See Hi Daniel! LMS", href: "/en/lms/" },
        ],
      },
      blocks: [
        {
          type: "cards",
          eyebrow: "How Hi Daniel! helps",
          title: "Everything a teacher does",
          columns: 3,
          items: [
            {
              icon: "book",
              title: "Learning materials",
              text: "Post videos, readings and documents by module and lesson; only your learners can download the materials.",
              status: "beta",
            },
            {
              icon: "layers",
              title: "Lesson design",
              text: "Order lessons into a clear path, mixing content with practice.",
              status: "beta",
            },
            {
              icon: "users",
              title: "Running a class",
              text: "Learners enrol in free courses; for paid courses, access is granted per person.",
              status: "beta",
            },
            {
              icon: "check",
              title: "Questions and assessment",
              text: "Instantly graded quizzes; written or file assignments for you to grade and comment on.",
              status: "beta",
            },
            {
              icon: "rocket",
              title: "Growing a course",
              text: "Keep courses as drafts, publish or archive them; update content at any time.",
              status: "beta",
            },
            {
              icon: "message",
              title: "Learner engagement",
              text: "Polls, discussions and games during sessions with Dan Platform.",
              status: "beta",
            },
            {
              icon: "sparkles",
              title: "AI help with lesson prep",
              text: "Suggested questions, lesson outlines and class activities; you always have the final say (Hi Daniel! Studio).",
              status: "roadmap",
            },
            {
              icon: "video",
              title: "Live online teaching",
              text: "Online sessions with a whiteboard right on the platform (Hi Daniel! Live).",
              status: "roadmap",
            },
            {
              icon: "globe",
              title: "Public course pages",
              text: "Present and sell courses online to new learners.",
              status: "roadmap",
            },
          ],
        },
        {
          type: "cards",
          eyebrow: "Use cases",
          title: "How do you teach?",
          columns: 3,
          items: [
            {
              icon: "teacher",
              title: "Private tutors",
              text: "One course per student group; homework and short tests are set and graded on the platform, and parents can follow along with their child.",
            },
            {
              icon: "briefcase",
              title: "Freelance lecturers",
              text: "One course reused across cohorts; materials are updated once and apply to every new learner.",
            },
            {
              icon: "lightbulb",
              title: "Training experts",
              text: "In-person workshops with polls and discussions; learners revisit materials and complete follow-up work afterwards.",
            },
          ],
        },
        {
          type: "notice",
          tone: "info",
          title: "About accounts during the Beta",
          text: "Hi Daniel! has not opened public sign-up and does not take online payments yet. If you would like to try it, get in touch to hear about the Beta Demo programme.",
        },
        {
          type: "faq",
          title: "Frequently asked questions",
          items: [
            {
              q: "Do I need to know coding or web design?",
              a: "No. You create courses, lessons and assignments with simple forms in your browser.",
            },
            {
              q: "Will AI write my lessons for me?",
              a: "Hi Daniel!'s AI tools are being built to assist, not replace, teachers: anything AI suggests needs your review and edits before use.",
            },
            {
              q: "Can my learners study on their phones?",
              a: "Yes, in the phone's web browser. There is no dedicated app yet.",
            },
          ],
        },
        {
          type: "cta",
          title: "Ready to bring your class to Hi Daniel!?",
          actions: [
            { label: "Get in touch", href: "/en/contact/#consulting", variant: "primary" },
            { label: "Read the blog for teachers", href: "/en/blog/" },
          ],
        },
      ],
    },
  },

  about: {
    meta: {
      title: "About Hi Daniel! — Human-centred education technology",
      description:
        "Hi Daniel! is an education technology brand building a learning ecosystem for teachers, learners and training organisations, applying AI responsibly.",
    },
    crumb: "About us",
    hero: {
      eyebrow: "About us",
      title: "Learning should feel like a conversation.",
      lead:
        "Hi Daniel! is an education technology brand focused on AI and digital transformation in teaching and learning. We are building an ecosystem that lets teachers spend time on their students rather than paperwork, and helps learners see clearly how they are progressing.",
    },
    blocks: [
      {
        type: "split",
        eyebrow: "What is Hi Daniel!?",
        title: "An ecosystem for teachers and learners",
        paragraphs: [
          "The name Hi Daniel! starts with a greeting. We want education technology to feel like one: approachable, friendly and something people want to come back to.",
          "The Hi Daniel! ecosystem includes Hi Daniel! LMS for courses, assignments and progress; Dan Platform for training management, surveys and engagement; and products in development for online classes (Live), AI-assisted authoring (Studio) and learning analytics (Insights).",
        ],
      },
      {
        type: "cards",
        title: "Vision and mission",
        columns: 2,
        items: [
          {
            icon: "compass",
            title: "Vision",
            text: "To become the learning ecosystem that teachers, learners and training organisations in Vietnam rely on every day — where technology makes teaching and learning lighter and more inspiring.",
          },
          {
            icon: "target",
            title: "Mission",
            text: "Bring teaching and learning tools into one place, remove repetitive work for teachers, help learners understand their own journey, and help organisations make decisions based on trustworthy data.",
          },
        ],
      },
      {
        type: "cards",
        eyebrow: "Core values",
        title: "What we hold on to",
        columns: 4,
        items: [
          { icon: "heart", title: "People first", text: "Technology serves teachers and learners, not the other way round." },
          { icon: "eye", title: "Transparency", text: "Be clear about what exists and what is in development; no exaggeration." },
          { icon: "lightbulb", title: "Simplicity", text: "Every click saved is more time for teaching." },
          { icon: "shield", title: "Responsibility", text: "Protect learner data and use AI with control." },
        ],
      },
      {
        type: "split",
        eyebrow: "Product philosophy",
        title: "Start from real classrooms",
        paragraphs: [
          "We build from what teachers do every day: preparing lessons, setting work, grading and following their students. Each feature is released step by step and tested with real users before it grows.",
          "That is why, on this website, existing features are labelled “Beta” and anything still in development is clearly marked “On the roadmap”.",
        ],
        points: [
          "Release in steps and listen to feedback before expanding.",
          "Vietnamese interface by default, with English available.",
          "Designed for both computers and phones.",
        ],
      },
      {
        type: "split",
        eyebrow: "Human-centred AI",
        title: "AI assists; teachers decide",
        paragraphs: [
          "We believe AI can save teachers preparation time and help learners get timely support. But AI can be wrong, and education needs the understanding only people bring.",
          "Hi Daniel!'s AI tools are being developed according to the principles below.",
        ],
        points: [
          "AI suggestions are always reviewed by a teacher before they reach learners.",
          "Say clearly when content was created with AI assistance.",
          "Never use AI to replace the final judgement about a learner.",
          "Send as little personal data as possible to AI providers, and only after clear notice.",
        ],
      },
      {
        type: "cards",
        title: "Who we serve",
        columns: 3,
        items: [
          { icon: "teacher", title: "Teachers and trainers", text: "Less repetitive work, more time for students.", href: "/en/solutions/teachers/" },
          { icon: "users", title: "Learners", text: "Know where you are and what to learn next.", href: "/en/lms/" },
          { icon: "building", title: "Training organisations", text: "Schools, centres and companies running training on one platform.", href: "/en/solutions/" },
        ],
      },
      {
        type: "notice",
        tone: "info",
        title: "Where we are today",
        text: "Hi Daniel! is in its Beta Demo phase. Hi Daniel! LMS and Dan Platform are being demonstrated and tested with issued accounts; Hi Daniel! Live, Studio and Insights are in development. Public sign-up is not open.",
      },
      {
        type: "cta",
        title: "Want to talk to Hi Daniel!?",
        actions: [
          { label: "Contact us", href: "/en/contact/", variant: "primary" },
          { label: "About the Beta Demo", href: "/en/demo/" },
        ],
      },
    ],
  },

  careers: {
    meta: {
      title: "Careers — Hi Daniel!",
      description:
        "Product culture, technology direction and the chance to contribute to education technology at Hi Daniel!. No open positions are published at the moment.",
    },
    crumb: "Careers",
    hero: {
      eyebrow: "Careers",
      title: "Help make learning light up.",
      lead:
        "We look for people who believe technology can make teaching and learning better — and who are patient enough to build it carefully.",
      status: "Hi Daniel! has no open positions published at the moment. When there are, they will be posted on this page.",
    },
    blocks: [
      {
        type: "cards",
        eyebrow: "How we work",
        title: "Product culture",
        columns: 3,
        items: [
          { icon: "users", title: "Close to users", text: "Every product decision starts by listening to teachers and learners." },
          { icon: "refresh", title: "Ship in steps", text: "Build small, test thoroughly, learn from feedback, then grow." },
          { icon: "eye", title: "Honesty", text: "Be clear about what is done and what is not; report test results as they are." },
        ],
      },
      {
        type: "split",
        eyebrow: "Technology direction",
        title: "Modern, accessible, responsible web",
        paragraphs: [
          "Hi Daniel! products are built on a modern web stack that works well on computers and phones, with a shared design system so every product feels consistent.",
          "We care about accessibility, performance on everyday devices, learner data protection and controlled use of AI.",
        ],
      },
      {
        type: "cards",
        title: "What you could contribute",
        columns: 2,
        items: [
          {
            icon: "lightbulb",
            title: "A creative environment",
            text: "Real problems from Vietnamese classrooms: from the experience of a senior teacher using a digital tool for the first time to how AI can support students without doing the work for them.",
          },
          {
            icon: "handshake",
            title: "How we collaborate",
            text: "Respect each other's expertise, challenge ideas openly, and write decisions down so those who come later understand why.",
          },
        ],
      },
      {
        type: "cta",
        title: "Want to hear when a suitable role opens?",
        text: "Keep an eye on this page. If you would like to collaborate in another way, get in touch.",
        actions: [{ label: "Partnership enquiries", href: "/en/contact/#partnership", variant: "primary" }],
      },
    ],
  },

  press: {
    meta: {
      title: "Press and media — Hi Daniel!",
      description: "Overview, brand identity and official logos of Hi Daniel! for journalists and media partners.",
    },
    crumb: "Press",
    hero: {
      eyebrow: "Press and media",
      title: "Information about Hi Daniel! for the media.",
      lead: "This page provides an overview, brand identity and official logos so Hi Daniel! can be presented accurately.",
    },
    blocks: [
      {
        type: "facts",
        title: "Brand overview",
        items: [
          { label: "Brand name", value: "Hi Daniel! (always with the exclamation mark)" },
          { label: "Field", value: "Education technology (EdTech)" },
          { label: "Website", value: "www.hidaniel.io.vn" },
          { label: "Stage", value: "Beta Demo — public sign-up not open" },
          { label: "Products in testing", value: "Hi Daniel! LMS, Dan Platform" },
          { label: "Products in development", value: "Hi Daniel! Live, Hi Daniel! Studio, Hi Daniel! Insights" },
        ],
      },
      {
        type: "split",
        title: "Short description",
        paragraphs: [
          "Hi Daniel! is a learning ecosystem for schools, training centres, companies and independent teachers. It includes Hi Daniel! LMS for courses, assignments, grading and progress; Dan Platform for training management, surveys, polls, discussions and interactive games; and products in development for online classes, AI-assisted authoring and learning analytics.",
          "Hi Daniel! is currently in its Beta Demo phase.",
        ],
      },
      {
        type: "downloads",
        title: "Official logos",
        intro: "Please use the logo as supplied: do not rotate, stretch, recolour the bubble or place it on orange. Use the white version on dark backgrounds. Minimum icon size: 24px.",
        items: [
          { label: "Icon — light backgrounds", href: "/brand/logo-mark.svg", note: "SVG, navy bubble" },
          { label: "Icon — dark backgrounds", href: "/brand/logo-mark-on-dark.svg", note: "SVG, white bubble" },
          { label: "Full logo", href: "/brand/logo-hi-daniel.png", note: "PNG 1254×1254" },
        ],
      },
      {
        type: "facts",
        title: "Brand identity",
        items: [
          { label: "Main colours", value: "Navy #0e2460 · Orange #ff6a13" },
          { label: "Typeface", value: "Be Vietnam Pro" },
          { label: "Writing the name", value: "“Hi Daniel!” — capital H and D, always followed by “!”" },
          { label: "Personality", value: "Youthful · Energetic · Clear · Friendly" },
        ],
      },
      {
        type: "notice",
        tone: "info",
        title: "Official announcements",
        text: "No press releases have been published yet. Official announcements will be posted on this page and on the Hi Daniel! blog.",
      },
      {
        type: "cta",
        title: "Media contact",
        text: "For interview requests or more information, please use the official contact channel.",
        actions: [{ label: "Contact", href: "/en/contact/#press", variant: "primary" }],
      },
    ],
  },

  webinars: {
    meta: {
      title: "Webinars and events — Hi Daniel!",
      description: "Planned Hi Daniel! webinar topics: AI in education, digital training, AI-assisted materials, classroom engagement and education data.",
    },
    crumb: "Webinars",
    hero: {
      eyebrow: "Webinars and events",
      title: "Let's talk about the future of teaching and learning.",
      lead: "Hi Daniel! is preparing a webinar series for teachers, education leaders and L&D professionals. These are the planned topics.",
      status: "No dates, speakers or joining links have been announced. This page will be updated once the programme is confirmed.",
    },
    blocks: [
      {
        type: "cards",
        title: "Planned topics",
        columns: 3,
        items: [
          {
            icon: "sparkles",
            title: "AI in education",
            text: "What AI can and should not do in the classroom; how teachers can use AI responsibly.",
            status: "roadmap",
          },
          {
            icon: "refresh",
            title: "Digital transformation of training",
            text: "Where to start, how to measure, and the common mistakes to avoid.",
            status: "roadmap",
          },
          {
            icon: "book",
            title: "Designing materials with AI",
            text: "From idea to lesson and practice questions, with the teacher as reviewer.",
            status: "roadmap",
          },
          {
            icon: "message",
            title: "More engagement in class",
            text: "Polls, group discussions and games: when they deepen learning rather than just adding fun.",
            status: "roadmap",
          },
          {
            icon: "chart",
            title: "Managing and analysing education data",
            text: "Which data actually helps improve teaching and learning.",
            status: "roadmap",
          },
          {
            icon: "compass",
            title: "Introducing the Hi Daniel! ecosystem",
            text: "An overview of Hi Daniel! LMS, Dan Platform and the products in development.",
            status: "roadmap",
          },
        ],
      },
      {
        type: "cta",
        title: "Suggest a topic or hear when dates are set?",
        text: "Send your suggestion through our contact channel. Meanwhile, the blog already covers many of these topics.",
        actions: [
          { label: "Suggest a topic", href: "/en/contact/#feedback", variant: "primary" },
          { label: "Read the blog", href: "/en/blog/" },
        ],
      },
    ],
  },

  developers: {
    meta: {
      title: "Developers — Hi Daniel!",
      description: "Integration direction, interoperability, security and versioning principles of the Hi Daniel! ecosystem. A public API has not been released.",
    },
    crumb: "Developers",
    hero: {
      eyebrow: "Developers",
      title: "An open ecosystem, built with care.",
      lead: "This page explains how Hi Daniel! intends to integrate with other systems. It is a statement of direction, not technical documentation.",
      status: "Hi Daniel! has not released a public API and does not issue API keys to third parties. API documentation will be published here when it is ready.",
    },
    blocks: [
      {
        type: "cards",
        title: "Integration principles",
        columns: 2,
        items: [
          {
            icon: "plug",
            title: "Interoperability",
            text: "Favour widely used open standards in education and on the web, so an organisation's data is never locked into one system.",
            status: "roadmap",
          },
          {
            icon: "code",
            title: "API direction",
            text: "REST over HTTPS, clear documentation and least-privilege scopes for every integrating application.",
            status: "roadmap",
          },
          {
            icon: "lock",
            title: "Security first",
            text: "Every access is authenticated and limited to the organisation's permissions; we will never ask anyone to share user passwords.",
            status: "roadmap",
          },
          {
            icon: "refresh",
            title: "Versioning",
            text: "Breaking changes get a new version and are announced a reasonable time in advance.",
            status: "roadmap",
          },
        ],
      },
      {
        type: "split",
        title: "How do the products connect today?",
        paragraphs: [
          "The hidaniel.io.vn website is a static presentation site: it only links to Hi Daniel! LMS and Dan Platform, makes no API calls, shares no cookies and never signs in on a user's behalf.",
          "Each product has its own sign-in page. Single sign-on (SSO) and third-party integration support are on the roadmap.",
        ],
      },
      {
        type: "cta",
        title: "Interested in integration?",
        text: "If your organisation needs to connect Hi Daniel! with an existing system, tell us what you need.",
        actions: [{ label: "Partnership enquiries", href: "/en/contact/#partnership", variant: "primary" }],
      },
    ],
  },

  mobile: {
    meta: {
      title: "Hi Daniel! on mobile devices",
      description: "Use Hi Daniel! in the browser on phones and tablets. There is no app on the App Store or Google Play yet.",
    },
    crumb: "On mobile",
    hero: {
      eyebrow: "On mobile devices",
      title: "Learn and teach right in your phone's browser.",
      lead: "The website and Hi Daniel! products are designed to work well on small screens. All you need is a modern web browser.",
      status: "There is no Hi Daniel! app on the App Store or Google Play yet. Be careful with any app called Hi Daniel! that is not announced on this page.",
    },
    blocks: [
      {
        type: "cards",
        title: "Ways to use it",
        columns: 2,
        items: [
          {
            icon: "globe",
            title: "Mobile-friendly (responsive) web",
            text: "Open it in Chrome, Safari, Edge or Firefox on a phone or tablet; the layout adapts to the screen.",
            status: "available",
          },
          {
            icon: "monitor",
            title: "Progressive Web App (PWA)",
            text: "Install to the home screen like an app. Not supported yet.",
            status: "roadmap",
          },
          {
            icon: "phone",
            title: "Android app",
            text: "An app installed from Google Play. Not released.",
            status: "roadmap",
          },
          {
            icon: "phone",
            title: "iOS app",
            text: "An app installed from the App Store. Not released.",
            status: "roadmap",
          },
        ],
      },
      {
        type: "split",
        title: "Tips for using Hi Daniel! on a phone",
        paragraphs: ["For the best experience on mobile devices:"],
        points: [
          "Keep your browser up to date.",
          "Use a stable Wi-Fi connection when watching lesson videos.",
          "Bookmark the sign-in page to open it quickly.",
          "For file assignments, prepare the file on your device before submitting.",
        ],
      },
      {
        type: "cta",
        title: "Need help using it on your phone?",
        actions: [
          { label: "Help Center", href: "/en/help/", variant: "primary" },
          { label: "Contact support", href: "/en/contact/#support" },
        ],
      },
    ],
  },

  demo: {
    meta: {
      title: "The Beta Demo programme — Hi Daniel!",
      description: "What the Hi Daniel! Beta Demo is, who it suits, what can be demonstrated, the limits of the Beta, and guidance for people who already have access.",
    },
    crumb: "Beta Demo",
    hero: {
      eyebrow: "Beta Demo",
      title: "An early look at the Hi Daniel! ecosystem.",
      lead:
        "The Beta Demo is the phase in which Hi Daniel! presents and tests its products with a small number of training organisations before the official release. This page explains what the Beta includes — and what it does not.",
      status: "This is an information page. Hi Daniel! does not run an online Beta sign-up or waitlist; participation is discussed directly with each organisation.",
      actions: [{ label: "Contact us for a demo", href: "/en/contact/#demo", variant: "primary" }],
    },
    blocks: [
      {
        type: "split",
        eyebrow: "Purpose",
        title: "Why a Beta phase?",
        paragraphs: [
          "An education product is only good if it works in real classrooms. The Beta lets us validate features with teachers and learners, find bugs and adjust before growing.",
        ],
        points: [
          "Demonstrate existing features to interested organisations.",
          "Run controlled trials with issued accounts.",
          "Collect feedback to set development priorities.",
        ],
      },
      {
        type: "cards",
        title: "Who it suits",
        columns: 4,
        items: [
          { icon: "school", title: "Schools", text: "Trialling digital classrooms with a core group of teachers.", href: "/en/solutions/schools/" },
          { icon: "building", title: "Training centres", text: "Managing courses, classes and learner progress.", href: "/en/solutions/academies/" },
          { icon: "briefcase", title: "Companies", text: "Running internal training and onboarding.", href: "/en/solutions/business/" },
          { icon: "teacher", title: "Independent teachers", text: "Moving their own classes onto a digital platform.", href: "/en/solutions/teachers/" },
        ],
      },
      {
        type: "cards",
        title: "What can be demonstrated",
        intro: "The exact list is agreed for each demo, depending on readiness at that time.",
        columns: 3,
        items: [
          { icon: "book", title: "Courses and lessons", text: "Courses, modules and lessons with video, reading, quizzes and assignments.", status: "beta" },
          { icon: "clipboard", title: "Assignments and grading", text: "Learners submit, teachers grade and comment; quizzes are graded instantly.", status: "beta" },
          { icon: "chart", title: "Progress tracking", text: "Learner progress and teacher gradebooks.", status: "beta" },
          { icon: "key", title: "Administration and roles", text: "Learner, teacher and administrator roles; granting and revoking access.", status: "beta" },
          { icon: "survey", title: "Engagement with Dan Platform", text: "Surveys, polls, discussions and interactive games.", status: "beta" },
          { icon: "sparkles", title: "Live, Studio, Insights", text: "Not part of the Beta Demo; may be presented as roadmap only.", status: "roadmap" },
        ],
      },
      {
        type: "split",
        eyebrow: "Limits",
        title: "How is the Beta different from the commercial release?",
        paragraphs: [
          "During the Beta, the product may change, may still have bugs, and some features may be paused for improvement. We recommend not relying on the Beta for activities your organisation cannot afford to interrupt.",
        ],
        points: [
          "No public sign-up — accounts are issued to participating organisations.",
          "No online payment; pricing on the website is indicative.",
          "No service-level agreement (SLA) as in a commercial release.",
          "Trial data should be sample data or data the organisation has agreed to use.",
        ],
      },
      {
        type: "steps",
        eyebrow: "Already have access?",
        title: "Guide for Beta users",
        items: [
          { title: "Get your account", text: "Accounts are provided by your organisation's administrator or your Hi Daniel! contact." },
          { title: "Sign in", text: "Use the “Log in” button at the top of the page, or the sign-in link you were sent." },
          { title: "Get started", text: "Learners open “My learning”; teachers open the teaching area; administrators open the admin area." },
          { title: "Send feedback", text: "Report bugs or ideas through your contact person or the Contact page." },
        ],
      },
      {
        type: "faq",
        title: "Beta Demo FAQ",
        items: [
          {
            q: "Can I sign up for the Beta myself?",
            a: "Not yet. Hi Daniel! does not run an online Beta sign-up. Contact us for a demonstration; participation in trials is discussed individually.",
          },
          {
            q: "Is the Beta free?",
            a: "Participation terms, including any costs, are agreed individually with each organisation. The website does not take payments.",
          },
          {
            q: "When will Hi Daniel! be officially released?",
            a: "No official release date has been announced. Updates will be posted on the blog and on this page.",
          },
          {
            q: "Will Beta data be kept after the official release?",
            a: "Migrating or deleting trial data will be agreed with each participating organisation. We recommend using sample data during the Beta.",
          },
          {
            q: "I forgot the password for my Beta account. What now?",
            a: "Use the password-recovery option on the product's sign-in page if there is one, or contact the administrator at the organisation that issued your account.",
          },
        ],
      },
      {
        type: "cta",
        title: "Want to see Hi Daniel! in action?",
        actions: [
          { label: "Contact us for a demo", href: "/en/contact/#demo", variant: "primary" },
          { label: "Help Center", href: "/en/help/" },
        ],
      },
    ],
  },

  contact: {
    meta: {
      title: "Contact — Hi Daniel!",
      description: "Contact Hi Daniel! for solution advice, product questions, demos, partnerships, technical support or feedback.",
    },
    crumb: "Contact",
    hero: {
      eyebrow: "Contact",
      title: "We are always happy to listen.",
      lead: "Choose the topic that fits so we can route your request to the right person and reply faster.",
    },
    channelTitle: "Official contact channel",
    emailLabel: "Email",
    phoneLabel: "Phone",
    writeEmail: "Write an email",
    noChannel: {
      title: "Our official contact channel is being updated",
      text: "Hi Daniel! will publish its official email address and phone number here. If your organisation is taking part in the Beta Demo, please reach out to your Hi Daniel! contact person. We do not use data-collection forms on the website at this stage.",
    },
    privacyNote:
      "The website does not store what you send: “Write an email” opens the email app on your device. Please do not send passwords or sensitive student information by email.",
    topicsTitle: "What can we help you with?",
    topics: [
      {
        id: "consulting",
        icon: "compass",
        title: "Solution advice",
        text: "Find the right solution for your school, centre or company.",
        subject: "[Hi Daniel!] Solution advice",
        bring: ["Type and size of your organisation", "The goals you want to reach", "When you hope to start"],
      },
      {
        id: "product",
        icon: "book",
        title: "Product questions",
        text: "Questions about Hi Daniel! LMS, Dan Platform or products in development.",
        subject: "[Hi Daniel!] Product question",
        bring: ["The product you are interested in", "Your specific question"],
      },
      {
        id: "demo",
        icon: "monitor",
        title: "Request a demo",
        text: "Book a demonstration of the features available during the Beta.",
        subject: "[Hi Daniel!] Demo request",
        bring: ["Organisation name", "Expected number of attendees", "Convenient times"],
      },
      {
        id: "partnership",
        icon: "handshake",
        title: "Partnerships",
        text: "Content partnerships, system integration or other forms of collaboration.",
        subject: "[Hi Daniel!] Partnership proposal",
        bring: ["A short introduction to your organisation", "The kind of partnership you propose"],
      },
      {
        id: "support",
        icon: "help",
        title: "Technical support",
        text: "Problems signing in or using a product with an issued account.",
        subject: "[Hi Daniel!] Technical support",
        bring: ["The product and page with the problem", "Steps that led to it", "Screenshots (without passwords)"],
      },
      {
        id: "feedback",
        icon: "message",
        title: "Feedback",
        text: "Ideas about the products, website content or webinar topics.",
        subject: "[Hi Daniel!] Feedback",
        bring: ["What you would like to tell us", "Suggestions for improvement, if any"],
      },
      {
        id: "press",
        icon: "megaphone",
        title: "Press and media",
        text: "Interview requests or information for the media.",
        subject: "[Hi Daniel!] Media request",
        bring: ["Name of the media outlet", "Topic and deadline"],
      },
    ],
    notForTitle: "This page is not for",
    notFor: [
      "Creating an account or requesting automatic access.",
      "Paying for or buying a plan.",
      "Sending passwords, verification codes or sensitive personal data.",
    ],
    related: [
      { label: "Help Center", href: "/en/help/" },
      { label: "About the Beta Demo", href: "/en/demo/" },
    ],
  },

  help: {
    meta: {
      title: "Help Center — Hi Daniel!",
      description: "Frequently asked questions about Hi Daniel!: getting started, signing in, password recovery, the Beta Demo, AI, privacy and common fixes.",
    },
    crumb: "Help Center",
    hero: {
      eyebrow: "Help Center",
      title: "How can we help?",
      lead: "Quick answers about Hi Daniel!, accessing the products, the Beta Demo and privacy.",
    },
    searchLabel: "Search the Help Center",
    searchPlaceholder: "For example: forgot password, Beta, mobile app…",
    allTopics: "All topics",
    noResults: "No matching questions. Try another keyword or contact us.",
    resultsCount: "{n} questions",
    categories: [
      {
        id: "about",
        icon: "compass",
        title: "About Hi Daniel!",
        text: "What Hi Daniel! is and which products it includes.",
        faqs: [
          {
            q: "What is Hi Daniel!?",
            a: "Hi Daniel! is a learning ecosystem for schools, training centres, companies and teachers, made up of Hi Daniel! LMS, Dan Platform and products in development (Live, Studio, Insights).",
          },
          {
            q: "Which products can be used today?",
            a: "Hi Daniel! LMS and Dan Platform are in Beta and accessed with issued accounts. Hi Daniel! Live, Studio and Insights are in development and cannot be used yet.",
          },
          {
            q: "How are Hi Daniel! LMS and Dan Platform different?",
            a: "Hi Daniel! LMS focuses on courses, lessons, assignments, grading and learning progress. Dan Platform focuses on training management and engagement: surveys, polls, discussions and games. The two systems have separate sign-in pages.",
          },
        ],
      },
      {
        id: "getting-started",
        icon: "rocket",
        title: "Getting started",
        text: "How to get an account and your first steps.",
        faqs: [
          {
            q: "How do I get a Hi Daniel! account?",
            a: "During the Beta, Hi Daniel! has not opened public sign-up. Accounts are issued to organisations taking part in trials. If you are interested, contact us.",
          },
          {
            q: "Can I get a 14-day free trial?",
            a: "Hi Daniel! does not currently offer a self-service trial. You can request a demonstration through the Contact page.",
          },
          {
            q: "What device do I need?",
            a: "A computer, tablet or phone with a modern web browser (Chrome, Safari, Edge, Firefox) and an Internet connection.",
          },
          {
            q: "Where should I start after signing in?",
            a: "Learners open “My learning” to see progress and the next lesson. Teachers open the teaching area to see their courses and work to grade. Administrators manage courses, learners and access in the admin area.",
          },
        ],
      },
      {
        id: "access",
        icon: "key",
        title: "Signing in and accounts",
        text: "Accessing the products with an issued account.",
        faqs: [
          {
            q: "Where do I sign in?",
            a: "Use the “Log in” button at the top of the website. If Hi Daniel! LMS has no public address yet, the button leads to the LMS overview page; in that case use the sign-in link your organisation provided.",
          },
          {
            q: "I forgot my password. What should I do?",
            a: "Use the password-recovery option (usually a “Forgot password” link) on the sign-in page of the product you use. If you cannot find it, contact the administrator at the organisation that issued your account.",
          },
          {
            q: "Does my LMS account also work for Dan Platform?",
            a: "No. Hi Daniel! LMS and Dan Platform are separate systems with separate accounts and sign-in pages. Single sign-on (SSO) is on the roadmap.",
          },
          {
            q: "I can't see my course after signing in.",
            a: "Paid courses need access granted by an administrator. Check you are signed in with the right account, then ask your organisation's administrator to grant access.",
          },
        ],
      },
      {
        id: "beta",
        icon: "lightbulb",
        title: "Beta Demo",
        text: "The current trial phase.",
        faqs: [
          {
            q: "What is the Beta Demo?",
            a: "It is the phase in which Hi Daniel! demonstrates and tests its products with some organisations before the official release. See the Beta Demo page for details.",
          },
          {
            q: "Are the prices on the website official?",
            a: "Pricing is indicative. The website does not take payments or online plan sign-ups; official prices are confirmed when terms are agreed with each organisation.",
          },
          {
            q: "Are the courses on the home page real?",
            a: "They are sample courses that illustrate how a course can be presented. They are not for sale and are not open for enrolment.",
          },
        ],
      },
      {
        id: "ai",
        icon: "sparkles",
        title: "AI in Hi Daniel!",
        text: "How Hi Daniel! uses AI.",
        faqs: [
          {
            q: "Does Hi Daniel! already have an AI assistant?",
            a: "Not yet. The AI assistant and AI authoring tools (Hi Daniel! Studio) are in development and not part of the Beta Demo.",
          },
          {
            q: "Will AI replace teachers?",
            a: "No. Hi Daniel!'s principle is that AI supports teachers; everything AI suggests must be reviewed by a teacher before it reaches learners.",
          },
          {
            q: "Is my data used to train AI?",
            a: "Hi Daniel!'s Beta products have no AI features yet. When they do, how data is processed will be explained in the privacy policy before it applies.",
          },
        ],
      },
      {
        id: "privacy",
        icon: "shield",
        title: "Privacy and security",
        text: "Data on the website and in the products.",
        faqs: [
          {
            q: "Does the hidaniel.io.vn website collect my data?",
            a: "The website is static: it has no forms, sets no cookies and uses no analytics or advertising tools. Like any website, the hosting server may record technical information such as your IP address when you visit. See the draft Privacy Policy for more.",
          },
          {
            q: "Does the website use cookies?",
            a: "The website sets no cookies. The 404 error page has a small game that remembers your chosen language in browser storage (localStorage) so it shows the right language next time.",
          },
          {
            q: "How can I keep my account safe?",
            a: "Use a unique password, don't share your account, sign out on shared computers and never send your password by email or message — even to someone claiming to work for Hi Daniel!.",
          },
        ],
      },
      {
        id: "troubleshooting",
        icon: "help",
        title: "Fixing common problems",
        text: "Frequent issues and how to solve them.",
        faqs: [
          {
            q: "A page shows an error or won't load.",
            a: "Reload the page, check your Internet connection, try another browser or a private window. If it still fails, note the page address and time to send to support.",
          },
          {
            q: "Lesson videos stutter or won't play.",
            a: "Check your connection speed, close other browser tabs and try again. On a phone, prefer a stable Wi-Fi connection.",
          },
          {
            q: "I can't submit a file assignment.",
            a: "Check the file opens on your device, its name has no special characters and your connection is stable. If it still fails, contact your teacher or support with a description of the problem.",
          },
          {
            q: "I see a “404 — page not found” page.",
            a: "The address may have changed or been mistyped. Go back to the home page or use the menu to find what you need.",
          },
        ],
      },
      {
        id: "support",
        icon: "mail",
        title: "Technical support",
        text: "When you need a person to help.",
        faqs: [
          {
            q: "How do I contact technical support?",
            a: "If your organisation is in the Beta, contact your organisation's administrator or your Hi Daniel! contact person. The official support channel is published on the Contact page.",
          },
          {
            q: "What should I include when reporting a bug?",
            a: "The product and page, the steps that led to the problem, your device and browser, and a screenshot. Never include your password.",
          },
        ],
      },
    ],
    guidesTitle: "Related guides",
    guides: [
      { title: "About the Beta Demo", text: "What the Beta includes and its limits.", href: "/en/demo/" },
      { title: "What Hi Daniel! LMS does", text: "The LMS features available for each role.", href: "/en/lms/" },
      { title: "Using it on a phone", text: "Ways to use Hi Daniel! on mobile devices.", href: "/en/mobile/" },
    ],
    stillNeedHelp: {
      title: "Didn't find your answer?",
      text: "Get in touch and describe the problem as precisely as you can.",
      actions: [
        { label: "Contact support", href: "/en/contact/#support", variant: "primary" },
        { label: "Read the blog", href: "/en/blog/" },
      ],
    },
  },

  terms: {
    meta: {
      title: "Terms of use (draft) — Hi Daniel!",
      description: "Draft terms of use for the Hi Daniel! website, pending owner and legal review.",
    },
    crumb: "Terms of use",
    title: "Terms of use",
    updated: UPDATED,
    intro:
      "These terms apply to your access to and use of the website www.hidaniel.io.vn (the “Website”). Hi Daniel! LMS and Dan Platform may have their own terms, provided when you are issued an account.",
    sections: [
      {
        id: "scope",
        title: "Use of the Website",
        paragraphs: [
          "The Website provides information about Hi Daniel! and the products in its ecosystem. You may view, read and share links to the Website's content for personal or work-related research.",
        ],
      },
      {
        id: "beta",
        title: "Beta status of the products",
        paragraphs: [
          "Hi Daniel! products are in the Beta Demo phase. They may change, be interrupted or contain bugs. Feature information on the Website reflects the status at the time of the update and may change.",
          "Pricing on the Website is indicative and is not an offer. The Website does not provide any purchase, payment or service sign-up function.",
        ],
      },
      {
        id: "access",
        title: "Access to the services",
        paragraphs: [
          "During the Beta, product accounts are issued only to organisations and individuals taking part in trials. Being able to visit the Website does not grant the right to use the products.",
        ],
        points: [
          "Do not share your account or password with others.",
          "Do not attempt unauthorised access, vulnerability scanning or disruption of the systems.",
          "Tell us if you notice your account being used without permission.",
        ],
      },
      {
        id: "ip",
        title: "Intellectual property",
        paragraphs: [
          "The name, logo, design and content of the Website belong to Hi Daniel! or the respective licensors. You may use the logo according to the guidance on the Press page to present Hi Daniel! accurately.",
        ],
      },
      {
        id: "content",
        title: "Use of content",
        paragraphs: [
          "You may quote short excerpts of blog posts with a link to the original. Do not copy posts in full, alter them in a way that changes their meaning, or use them to mislead about Hi Daniel!.",
          "Blog posts are general information and do not replace professional educational, legal or technical advice for a specific situation.",
        ],
      },
      {
        id: "responsibility",
        title: "Responsibilities",
        paragraphs: [
          "We strive to keep the Website accurate and up to date but do not guarantee it will always be available or error-free. To the extent permitted by law, Hi Daniel! is not liable for damage arising from the use of information on the Website.",
          "You are responsible for using the Website lawfully and in line with these terms.",
        ],
      },
      {
        id: "ai",
        title: "Limits of AI features",
        paragraphs: [
          "Hi Daniel!'s AI features are in development. When provided, AI-generated content may be inaccurate or incomplete and must be checked by users — especially teachers — before use. AI does not replace human professional judgement.",
        ],
      },
      {
        id: "third-party",
        title: "Third-party services and links",
        paragraphs: [
          "The Website is hosted by a web hosting provider and may link to other systems, including Hi Daniel! LMS and Dan Platform. Each system has its own terms and policies.",
        ],
      },
      {
        id: "changes",
        title: "Changes to these terms",
        paragraphs: [
          "We may update these terms. A new version takes effect when published on the Website, with the update date shown at the top of the page.",
        ],
      },
      {
        id: "contact",
        title: "Contact",
        paragraphs: [
          "Please send any questions about these terms through the official channel on the Contact page. Details of the legal entity operating the Website will be added once confirmed.",
        ],
      },
    ],
  },

  privacy: {
    meta: {
      title: "Privacy policy (draft) — Hi Daniel!",
      description: "Draft privacy policy of the Hi Daniel! website, pending owner and legal review.",
    },
    crumb: "Privacy policy",
    title: "Privacy policy",
    updated: UPDATED,
    intro:
      "This policy describes the data the website www.hidaniel.io.vn (the “Website”) processes when you visit. It is based on a review of the Website's source code. Hi Daniel! LMS and Dan Platform are separate systems; data in those systems is governed by their own policies, provided to users who are issued accounts.",
    sections: [
      {
        id: "collect",
        title: "What data the Website collects",
        paragraphs: ["The Website is static. According to the source-code review at the time of this update:"],
        points: [
          "The Website has no forms that collect personal information (no sign-up, no newsletter, no contact form).",
          "The Website does not install analytics, advertising or third-party tracking tools.",
          "The Website sets no cookies.",
        ],
      },
      {
        id: "hosting",
        title: "Technical data recorded by the hosting server",
        paragraphs: [
          "As with any website, when you visit, the hosting provider may record technical information such as your IP address, time of access, requested page and browser details to operate and protect the service. This processing follows the hosting provider's policy. The name of the hosting provider and the log-retention period will be added once confirmed.",
        ],
      },
      {
        id: "storage",
        title: "Browser storage",
        paragraphs: [
          "The 404 error page has a small game that runs entirely in your browser. It stores your chosen language in the browser's local storage (localStorage, key “hd404.lang”). This value is never sent anywhere, and you can remove it by clearing site data in your browser.",
        ],
      },
      {
        id: "third-party",
        title: "Third-party services",
        paragraphs: ["The Website may connect to the following services:"],
        points: [
          "The website hosting provider (see section 2).",
          "Google Fonts: only the 404 error page loads the Be Vietnam Pro font directly from Google's servers, so Google may receive your IP address when that page is opened. All other pages use fonts hosted with the Website.",
          "Links to Hi Daniel! LMS and Dan Platform: when you choose to sign in, you leave the Website for the respective system.",
          "Email links: “Write an email” opens the email app on your device; the email is processed by your own email provider.",
        ],
      },
      {
        id: "products",
        title: "Data in Hi Daniel! products",
        paragraphs: [
          "When you are issued a Hi Daniel! LMS or Dan Platform account, data such as your name, email, courses, submissions and grades are processed in those systems to provide learning services. The purposes, legal basis, retention periods and your rights over this data will be set out in each product's own policy.",
        ],
      },
      {
        id: "learners",
        title: "Learner and children's data",
        paragraphs: [
          "Hi Daniel! aims to serve schools, where many learners are minors. Processing children's data requires appropriate consent under the law and must be agreed with the school before the products are used. The Website does not collect children's data.",
        ],
      },
      {
        id: "ai",
        title: "Processing by AI providers",
        paragraphs: [
          "The Website and Beta products currently send no user data to AI providers. When AI features are introduced, we will clearly explain which data is processed, by which provider and for what purpose before they apply.",
        ],
      },
      {
        id: "rights",
        title: "Your rights",
        paragraphs: [
          "You have the right to be informed about, access, correct, delete and object to the processing of your personal data under Vietnamese personal-data-protection law. The exact scope will be confirmed by legal review.",
        ],
      },
      {
        id: "security",
        title: "Security",
        paragraphs: [
          "The Website is served over HTTPS. It does not store passwords or account data. We will never ask you to send your password by email or message.",
        ],
      },
      {
        id: "contact",
        title: "Privacy contact",
        paragraphs: [
          "Please send any request about personal data through the official channel on the Contact page. Details of the legal entity and the data-protection contact will be added once confirmed.",
        ],
      },
    ],
  },

  cookies: {
    meta: {
      title: "Cookie policy (draft) — Hi Daniel!",
      description: "Draft cookie policy of the Hi Daniel! website: the website sets no cookies and uses no analytics or advertising tools.",
    },
    crumb: "Cookie policy",
    title: "Cookie policy",
    updated: UPDATED,
    intro: "This page explains how the website www.hidaniel.io.vn (the “Website”) uses cookies and browser storage, based on a source-code review and browser testing at the time of this update.",
    sections: [
      {
        id: "summary",
        title: "Summary",
        paragraphs: [
          "The Website sets no cookies and uses no analytics or advertising cookies. It therefore shows no cookie-consent dialog.",
        ],
      },
      {
        id: "categories",
        title: "Categories",
        paragraphs: ["By category:"],
        points: [
          "Essential: no cookies.",
          "Functional: no cookies. Only the 404 error page stores your chosen language in localStorage (key “hd404.lang”), which is never sent anywhere.",
          "Analytics: not used.",
          "Marketing: not used.",
        ],
      },
      {
        id: "third-party",
        title: "Third-party cookies",
        paragraphs: [
          "When you leave the Website to sign in to Hi Daniel! LMS or Dan Platform, those systems may use cookies needed for signing in, under their own policies. The 404 error page loads fonts from Google Fonts; according to Google, that service does not set cookies.",
        ],
      },
      {
        id: "control",
        title: "How to control them",
        paragraphs: ["You can delete cookies and site data at any time in your browser settings."],
      },
      {
        id: "changes",
        title: "Changes",
        paragraphs: [
          "If the Website starts using cookies or analytics tools, this policy will be updated and an appropriate consent mechanism put in place before they are deployed.",
        ],
      },
    ],
  },
};

export default en;
