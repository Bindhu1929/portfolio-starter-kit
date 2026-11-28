/* =====================================================================
   YOUR PORTFOLIO CONTENT  —  edit this file, nothing else.
   =====================================================================
   This is the ONLY file you need to change for normal edits.
   The page reads everything below and builds itself from it.

   New here? Open the website and read the friendly "Start here" box at
   the top — it walks you through the first steps. (You can hide that box
   later: see GUIDE below.)

   How this file works:
     • Lines starting with //  are comments (notes to you). They are
       ignored by the website. You can read them or delete them.
     • Each setting looks like   key: "value",
       Change the text inside the "quotes". Keep the quotes and the
       comma at the end.
     • A 👉 EDIT marker means "this is a thing you'll probably change".

   If something breaks after an edit, you most likely deleted a quote,
   a comma, or a curly brace { }. Undo your last change and try again.
   (Tip: edit in VS Code — it's free and colours the text, so a missing
   quote is easy to spot.)
   ===================================================================== */


/* =====================================================================
   ⭐ QUICK START — edit these 6 things first (5 minutes)
   ---------------------------------------------------------------------
   1. your name ........... HERO → name
   2. your tagline ........ HERO → tagline
   3. your photo .......... ABOUT → photo  (drop a file in /assets/img)
   4. one project ......... PROJECTS → first item in the list
   5. your email .......... CONTACT → email   (and SOCIAL → mail)
   6. the accent colour ... THEME → palette   ("slate" "forest" "sunset" "violet" "rose" "ocean" "mono")
      (and try THEME → style  "soft" or "flat"  for a whole different look)

   The example content below is GENERIC on purpose — it fits anyone
   (student, designer, writer, maker, career-changer…). Replace it with
   your own. Everything already looks finished, so take your time.
   ===================================================================== */


const SITE = {

  /* ===================================================================
     ===== THEME (colours & font) =====================================
     ===================================================================
     Pick ONE palette name below. To preview another, change the word
     and refresh — OR just click the colour buttons in the "Start here"
     box on the website. Want fully custom colours? Open css/styles.css
     and edit the variables at the very top — the README shows you how. */
  theme: {
    palette: "slate",        // 👉 EDIT — colour: "slate" "forest" "sunset" "violet" "rose" "ocean" "mono"
    style: "soft",           // 👉 EDIT — the "look": "soft" (rounded, default) or "flat" (squared/editorial)
    defaultMode: "auto",     // "auto" follows the visitor's device · or force "light" / "dark"
    font: "system",          // "system" (fast, no download) or a Google Font name — see README
  },

  /* ===================================================================
     ===== GUIDE (the "Start here" help box on the website) ===========
     ===================================================================
     A friendly box at the top of your site that teaches you what to do.
     Only YOU really need it. When you're finished setting up, set
     show: false to remove it for good. (Visitors can also click ✕ to
     hide it in their own browser.) */
  guide: {
    show: false,              // 👉 EDIT — set to false when you're done setting up
  },

  /* ===================================================================
     ===== COMMUNITY  (where this template comes from) ================
     ===================================================================
     A friendly link to the portfolio community — a place to find more
     templates, get help, and share the site you build. It appears in
     the "Start here" box while you set up. Set show: false to hide it. */
  community: {
    show: true,
    label: "Portfolio Community",
    url: "https://example.com/portfolio-community",   // 👉 EDIT — the community's web address
  },

  /* ===================================================================
     ===== SITE / SEO  (how your site looks in Google & when shared) ==
     ===================================================================
     Fill these in once your site is online. The url is the address
     people will visit (you get it from GitHub Pages — see the README). */
  site: {
    url: "https://christian-y-wu.github.io/portfolio-starter-kit/",   // 👉 EDIT — your live web address
    title: "Mulaguru Bindhu Sree — AI Fluency Portfolio",              // 👉 EDIT — shows in the browser tab & Google
    description:                                          // 👉 EDIT — 1 sentence Google shows under your title
      "Welcome to my personal portfolio — my projects, my story, and how to get in touch.",
    ogImage: "assets/img/og-image.svg",   // 👉 EDIT — the picture shown when your link is shared (1200×630)
    locale: "en",                          // language code, e.g. "en", "pt", "da"
  },

  /* ===================================================================
     ===== NAVBAR  (the bar pinned to the top) ========================
     =================================================================== */
  nav: {
    brand: "Mulaguru Bindhu Sree",       // 👉 EDIT — your name or logo text (top-left)
    showThemeToggle: true,   // the light/dark switch
    showDotRail: true,       // the little dots on the right that show which section you're in (set false to hide)
    commandPalette: true,    // the quick search (press Ctrl/⌘ + K or "/") — jump anywhere, switch theme, copy email
  },

  /* ===================================================================
     ===== HERO  (the big first screen — your headline moment) ========
     =================================================================== */
  hero: {
    statusText: "Available for new opportunities",  // 👉 EDIT — e.g. "Based in your city" or "Open to freelance"
    statusOpen: true,                  // true = green dot, false = grey dot
    eyebrow: "Hi, my name is",         // the small line above your name
    name: "Mulaguru Bindhu Sree",
nameHighlight: "Sree",
tagline:
  "AI Fluency learner passionate about Artificial Intelligence, prompt engineering, data analysis, and exploring practical AI applications.",
    typewriter: false,                 // OPTIONAL typing animation on the name (off under reduced-motion)

    // The two buttons under your tagline. The "href" jumps to a section.
    primaryCta:   { label: "View my work", href: "#projects" },  // 👉 EDIT
    secondaryCta: { label: "About me",     href: "#about" },     // 👉 EDIT

    // "Download CV" button → put your real PDF at assets/cv.pdf (keep the name).
    // Not got a CV? Set show: false to hide the button.
   cv: { show: false, label: "Download CV", file: "assets/cv.pdf" },

    // The "At a glance" card on the right. Each row scrolls to a section.
    // icon names: user · briefcase · graduation · wrench · folder · pen · map-pin · mail
    glanceTitle: "At a glance",
    glance: [
      { icon: "map-pin", label: "Based in", value: "Tirupati, India", href: "#about" },
{ icon: "user", label: "About", value: "AI Fluency Learner", href: "#about" },
{ icon: "briefcase", label: "Experience", value: "AI Fluency Internship", href: "#experience" },
{ icon: "folder", label: "Projects", value: "My AI Projects", href: "#projects" },
    ],
  },

  /* ===================================================================
     ===== SECTION ORDER & VISIBILITY  (the "section registry") =======
     ===================================================================
     This single list controls which sections appear AND their order.
       • To HIDE a section:    change show: true  →  show: false
       • To REORDER sections:  move a whole line up or down
       • To RENAME a nav link: change the "nav" text
     The "id" must stay the same (the code matches content to it). */
  
sections: [
  { id: "about",        nav: "About",        show: true  },
  { id: "now",          nav: "Now",           show: true  },
  { id: "stats",        nav: "Highlights",    show: false },
  { id: "experience",   nav: "Experience",    show: true  },
  { id: "education",    nav: "Education",     show: true  },
  { id: "skills",       nav: "Skills",        show: true  },
  { id: "projects",     nav: "Projects",      show: true  },
  { id: "gallery",      nav: "Gallery",       show: false },
  { id: "writing",      nav: "Writing",       show: false },
  { id: "testimonials", nav: "References",    show: false },
  { id: "contact",      nav: "Contact",       show: true  },
],


  /* ===================================================================
     ===== ABOUT ======================================================
     =================================================================== */
  
about: {
  intro: "A little about me",
  photo: "assets/img/portrait.svg",
  photoAlt: "Portfolio illustration of Mulaguru Bindhu Sree",

  paragraphs: [
    "Hi, I'm Mulaguru Bindhu Sree, a B.Tech student specializing in Artificial Intelligence and Machine Learning at Mohan Babu University, Tirupati.",
    "I recently completed an AI Fluency internship with FlyRank Corp., where I explored AI tools, prompt engineering, AI workflows, portfolio planning, and practical applications of artificial intelligence.",
    "I enjoy learning new technologies, exploring creative ideas, and using AI tools to solve problems and improve the way I work."
  ],

  interests: [
    "Artificial Intelligence",
    "Prompt Engineering",
    "Data Analysis",
    "Learning New Technologies",
    "Creative Problem Solving"
  ],

  quickFacts: [
    { label: "Location", value: "Tirupati, India" },
    { label: "Education", value: "B.Tech. AI & ML" },
    { label: "University", value: "Mohan Babu University" },
    { label: "Languages", value: "English" }
  ],
},


  /* ===================================================================
     ===== NOW  (what you're up to right now) — safe to delete ========
     ===================================================================
     A friendly "currently" list. icon names: wrench · pen · folder · user */
  
now: {
  intro: "What I'm currently working on",
  items: [
    { icon: "folder", text: "Building my personal portfolio website." },
    { icon: "pen", text: "Practising prompt engineering and AI-assisted workflows." },
    { icon: "wrench", text: "Exploring practical applications of Artificial Intelligence." },
  ],
},


  /* ===================================================================
     ===== HIGHLIGHTS / STATS  ("by the numbers") — safe to delete ====
     ===================================================================
     A row of big numbers that gently count up when scrolled into view.
     OFF by default — set the "stats" line in the section list above to
     show: true to switch it on.
       value · any text — "5+", "100%", "30"
       label · what the number means */
  stats: {
    intro: "A few highlights",
    items: [
      { value: "5+",   label: "Years doing what I love" }, // 👉 EDIT
      { value: "30",   label: "Projects completed" },      // 👉 EDIT
      { value: "12",   label: "Happy collaborators" },     // 👉 EDIT
      { value: "100%", label: "Made with care" },          // 👉 EDIT
    ],
  },

  /* ===================================================================
     ===== EXPERIENCE  (your history — a timeline) ====================
     ===================================================================
     This works for ANY field — jobs, internships, volunteering, clubs.
     Copy a whole { ... } block to add another entry. Each block:
       title  · your role / position
       org    · the place (company, school, group…)
       dates  · any text, e.g. "2022 — Present"
       logo   · OPTIONAL small image path, or "" for none
       bullets· 1–3 short lines about what you did (a list) */

experience: {
  intro: "My internship experience",
  items: [
    {
      title: "AI Fluency Intern",
      org: "FlyRank Corp. — FlyRank.ai",
      dates: "July 2026 — November 2026",
      logo: "",
      bullets: [
        "Completed guided assignments focused on AI tools, AI workflows, and prompt engineering.",
        "Explored portfolio planning, case study development, content creation, and AI-assisted productivity.",
        "Worked on practical learning activities, including Sales Performance Analysis using monthly sales data.",
        "Developed skills in problem-solving, documentation, and applying AI tools to practical tasks."
      ],
    },
  ],
},


  /* ===================================================================
     ===== EDUCATION  (same timeline pattern, simpler) ================
     =================================================================== */

education: {
  intro: "My academic background",
  items: [
    {
      title: "Bachelor of Technology (B.Tech.)",
      org: "Mohan Babu University, Tirupati",
      dates: "Currently Pursuing — 7th Semester",
      logo: "",
      bullets: [
        "Specialization: Artificial Intelligence and Machine Learning.",
        "Developing knowledge in programming, AI concepts, machine learning, and problem-solving."
      ],
    },
  ],
},


  /* ===================================================================
     ===== SKILLS / TOOLKIT  (grouped tags) ===========================
     ===================================================================
     Group your skills however makes sense for YOU. Rename the groups,
     add your own. Each group has a "name" and a list of "items". */
  
skills: {
  intro: "Skills and technologies I'm exploring",
  groups: [
    {
      name: "AI Skills",
      items: [
        "Prompt Engineering",
        "AI Tool Usage",
        "AI Workflows",
        "AI-Assisted Productivity"
      ]
    },
    {
      name: "Technical Skills",
      items: [
        "Artificial Intelligence",
        "Machine Learning",
        "Data Analysis",
        "Problem Solving"
      ]
    },
    {
      name: "Project Skills",
      items: [
        "Portfolio Development",
        "Case Study Creation",
        "Documentation",
        "Sales Performance Analysis"
      ]
    },
    {
      name: "Professional Skills",
      items: [
        "Communication",
        "Teamwork",
        "Critical Thinking",
        "Continuous Learning"
      ]
    },
  ],
},


  /* ===================================================================
     ===== PROJECTS  (your work — the star of the show) ===============
     ===================================================================
     

projects: {
  filters: true,
  intro: "My AI Fluency internship assignments and practical projects",
  items: [
    {
      featured: false,
      title: "AI Workflow Audit and Tool Setup",
      description:
        "Explored existing workflows, identified opportunities to use AI tools, and prepared an effective AI-assisted workflow setup.",
      image: "",
      tags: ["AI Fluency", "AI Tools", "AI Workflows"],
      links: [],
    },
    {
      featured: false,
      title: "Portfolio Sitemap + Toolkit",
      description:
        "Planned the structure of my personal portfolio, organized its sections, and identified the tools and resources needed to build it.",
      image: "",
      tags: ["Portfolio Planning", "AI Tools", "Organization"],
      links: [],
    },
    {
      featured: false,
      title: "What Are You Proving?",
      description:
        "Identified the skills, strengths, and professional goals I wanted to demonstrate through my portfolio and project work.",
      image: "",
      tags: ["Career Goals", "Self Assessment", "Portfolio"],
      links: [],
    },
    {
      featured: false,
      title: "Frame It as Cases: Work That Speaks for Itself",
      description:
        "Learned to present project work as meaningful case studies by explaining the problem, the work completed, and the outcomes.",
      image: "",
      tags: ["Case Studies", "Documentation", "Presentation"],
      links: [],
    },
    {
      featured: false,
      title: "The Prompt Ladder",
      description:
        "Practised improving prompts step by step to get clearer, more useful, and better-structured responses from AI tools.",
      image: "",
      tags: ["Prompt Engineering", "AI Tools", "Communication"],
      links: [],
    },
    {
      featured: true,
      title: "Sales Performance Analysis (January–June)",
      description:
        "Analyzed monthly sales data for a small online retail business, identified trends, compared monthly performance, and found an overall sales growth of 30% from January to June.",
      image: "",
      tags: [
        "Data Analysis",
        "Sales Analysis",
        "AI Fluency",
        "Problem Solving"
      ],
      links: [],
    },
  ],
},



  /* ===================================================================
     ===== GALLERY  (a photo grid) — safe to delete ===================
     ===================================================================
     Click a photo to enlarge it (a simple built-in lightbox). Drop your
     images in /assets/img and list them here. Square-ish photos look best.
       image   · the picture path
       caption · OPTIONAL — shown under the photo and in the viewer ("" hides it) */
  gallery: {
    intro: "A few moments & visuals",
    items: [
      { image: "assets/img/gallery-1.svg", caption: "Add a caption — or leave it blank" }, // 👉 EDIT
      { image: "assets/img/gallery-2.svg", caption: "Click a photo to enlarge it" },
      { image: "assets/img/gallery-3.svg", caption: "" },
      { image: "assets/img/gallery-4.svg", caption: "Swap these for your own pictures" },
      { image: "assets/img/gallery-5.svg", caption: "" },
      { image: "assets/img/gallery-6.svg", caption: "Add or remove as many as you like" },
    ],
  },

  /* ===================================================================
     ===== WRITING  (optional blog/notes teasers) — safe to delete ====
     ===================================================================
     These are just static cards for now. The GROWING.md guide explains
     how to load real posts from a blog or notes app later. */
  writing: {
    intro: "Notes & things I've written",
    items: [
      {
        title: "What I learned starting something new",   // 👉 EDIT
        date: "2024-11-02",                                // 👉 EDIT — YYYY-MM-DD
        blurb: "A few honest reflections on beginning a project from scratch — the nerves, the small wins, and what I'd do differently.",
        url: "https://example.com/post-one",               // 👉 EDIT
      },
      {
        title: "On staying motivated",
        date: "2024-08-19",
        blurb: "Simple habits that help me keep going when a project gets hard or the excitement wears off.",
        url: "https://example.com/post-two",
      },
      {
        title: "My favourite tools this year",
        date: "2024-05-30",
        blurb: "A short, friendly round-up of the apps and gear that made my year a little easier.",
        url: "https://example.com/post-three",
      },
    ],
  },

  /* ===================================================================
     ===== TESTIMONIALS / REFERENCES  — safe to delete ================
     =================================================================== */
  testimonials: {
    intro: "Kind words",
    items: [
      {
        quote: "A pleasure to work with — thoughtful, dependable, and always willing to help. I'd happily team up again.", // 👉 EDIT
        name: "Sam Rivera",          // 👉 EDIT
        role: "Colleague",           // 👉 EDIT
      },
      {
        quote: "Brings good energy and real care to everything they do. The kind of person who makes a team better.",
        name: "Jordan Lee",
        role: "Mentor",
      },
    ],
  },

  /* ===================================================================
     ===== CONTACT ====================================================
     =================================================================== */
 
contact: {
  intro: "Get in touch",
  heading: "Let's connect",
  text: "Thank you for visiting my portfolio. I'm always interested in learning, sharing ideas, and connecting with people who are passionate about technology and Artificial Intelligence.",
  email: "",
  emailButtonLabel: "Send me an email",
  form: false,
  formAction: "",
},

  /* ===================================================================
     ===== FOOTER =====================================================
     =================================================================== */
  
footer: {
  tagline: "Thank you for visiting my portfolio. Keep learning and growing!",
  repo: {
    label: "View my GitHub repository",
    url: "https://github.com/Bindhu1929/portfolio-starter-kit",
  },
  showCredit: false,
},


  /* ===================================================================
     ===== SOCIAL LINKS  (used in the hero, contact, and footer) ======
     ===================================================================
     Add, remove, or reorder. Set a url to "" to hide that icon.
     Available icon names:
       github · linkedin · x (twitter) · instagram · dribbble · mastodon
       bluesky · youtube · codepen · globe (website) · mail (email)
     For "mail", write the address with mailto:  — see below. */
  

social: [
  { icon: "github", label: "GitHub", url: "https://github.com/Bindhu1929" },
],

};

/* Make the config available to the page. (Leave this line alone.) */
window.SITE = SITE;
