// All content here is SAMPLE DATA, made up for the Interface Unlocked challenge.
// No real people, contacts or registrations.

export type Accent = "blue" | "red" | "yellow" | "green";
export type EventType = "Workshop" | "Hackathon" | "Talk" | "Study Jam";

/** One colour per event type, used everywhere (deck, chips, tags, detail page). */
export const typeAccent: Record<EventType, Accent> = {
  Workshop: "blue",
  Hackathon: "red",
  Talk: "yellow",
  "Study Jam": "green",
};

export const eventTypes: EventType[] = ["Workshop", "Hackathon", "Talk", "Study Jam"];

export type GdgEvent = {
  slug: string;
  title: string;
  type: EventType;
  start: string; // ISO with +05:30
  end: string;
  mode: "In person" | "Online";
  venue: string;
  summary: string;
  description: string;
  agenda: { time: string; item: string }[];
  bring?: string[];
  speakers: { name: string; role: string }[];
  registerUrl: string;
  recap?: string;
};

export const events: GdgEvent[] = [
  {
    slug: "flutter-from-zero",
    title: "Flutter from Zero",
    type: "Workshop",
    start: "2026-11-29T16:40:00+05:30",
    end: "2026-11-29T19:40:00+05:30",
    mode: "In person",
    venue: "Civil Seminar Hall, RVCE",
    summary: "Build and run your first cross-platform app in three hours. No prior Flutter needed.",
    description:
      "A hands-on evening for complete beginners. We start with what a widget is, build a small to-do app together, and finish by running it on your own phone. Mentors will walk the room, so nobody gets stuck alone.",
    agenda: [
      { time: "16:40", item: "Setup check and a five-minute Dart primer" },
      { time: "17:10", item: "Widgets, layouts and state, live-coded together" },
      { time: "18:25", item: "Build your to-do app in pairs" },
      { time: "19:25", item: "Run it on your phone, show and tell" },
    ],
    bring: ["A laptop with Flutter installed (guide sent after you register)", "A USB cable for your phone"],
    speakers: [
      { name: "Attiguppe Adolf", role: "GDG Lead" },
      { name: "Pattangere Partha", role: "Development Lead" },
    ],
    registerUrl: "https://example.com/register/flutter-from-zero",
  },
  {
    slug: "gemini-api-study-jam",
    title: "Gemini API Study Jam",
    type: "Study Jam",
    start: "2026-12-03T17:00:00+05:30",
    end: "2026-12-03T18:30:00+05:30",
    mode: "Online",
    venue: "Online (link shared after you register)",
    summary: "A guided, self-paced lab evening. Call a model from your own code and ship a tiny app.",
    description:
      "Study Jams are learn-together sessions. You work through a short set of labs at your own pace while facilitators answer questions in the call. By the end you will have a small app that sends a prompt and shows the answer.",
    agenda: [
      { time: "17:00", item: "Kick-off and how the labs work" },
      { time: "17:15", item: "Lab 1: your first request" },
      { time: "17:45", item: "Lab 2: a tiny chat UI" },
      { time: "18:15", item: "Open questions" },
    ],
    bring: ["A laptop and a stable internet connection"],
    speakers: [{ name: "Basavangudi Basava", role: "AI/ML Lead" }],
    registerUrl: "https://example.com/register/gemini-study-jam",
  },
  {
    slug: "campus-to-open-source",
    title: "From Campus to Open Source",
    type: "Talk",
    start: "2026-12-10T16:40:00+05:30",
    end: "2026-12-10T18:10:00+05:30",
    mode: "In person",
    venue: "MCA Seminar Hall, RVCE",
    summary: "How to find your first issue, write a good pull request and not be scared of maintainers.",
    description:
      "Two senior students share how they went from zero commits to regular contributors. Expect real stories, a live walkthrough of a first pull request, and a long Q&A.",
    agenda: [
      { time: "16:40", item: "Why open source is worth your time" },
      { time: "17:10", item: "Live: from issue to merged pull request" },
      { time: "17:40", item: "Q&A" },
    ],
    speakers: [
      { name: "Who Dis", role: "Open Source Lead" },
      { name: "Koramangala Kavya", role: "Open Source Lead" },
    ],
    registerUrl: "https://example.com/register/campus-to-oss",
  },
  {
    slug: "build-a-thon-2027",
    title: "Build-a-thon 2027",
    type: "Hackathon",
    start: "2027-01-16T17:00:00+05:30",
    end: "2027-01-17T17:00:00+05:30",
    mode: "In person",
    venue: "Chemical Seminar Hall, RVCE",
    summary: "24 hours, teams of up to four, one theme revealed at the start. Beginners very welcome.",
    description:
      "Our flagship overnight build. Form a team or find one at the mixer, pick a problem from the theme and build something that works. Mentors check in every few hours and there is a short demo for every team the next evening.",
    agenda: [
      { time: "17:00", item: "Check-in and team mixer" },
      { time: "18:00", item: "Theme reveal, hacking starts" },
      { time: "00:00", item: "Midnight mentor round" },
      { time: "17:00", item: "Demos and wrap-up (next day)" },
    ],
    bring: ["Laptop and charger", "Student ID", "A water bottle"],
    speakers: [{ name: "Organising team", role: "GDG on Campus RVCE" }],
    registerUrl: "https://example.com/register/build-a-thon",
  },
  // ---- Past events ----
  {
    slug: "compose-camp",
    title: "Compose Camp",
    type: "Workshop",
    start: "2026-10-18T16:40:00+05:30",
    end: "2026-10-18T19:40:00+05:30",
    mode: "In person",
    venue: "ETE Seminar Hall, RVCE",
    summary: "Building Android screens with Jetpack Compose, one small app at a time.",
    description: "An evening of hands-on Android UI building with Jetpack Compose.",
    agenda: [],
    speakers: [{ name: "Pattangere Partha", role: "Development Lead" }],
    registerUrl: "https://example.com/register/compose-camp",
    recap:
      "Most people walked in having never opened Android Studio and walked out with a working profile-card app. The favourite moment was the live preview: change one line, watch the screen update.",
  },
  {
    slug: "cloud-study-jam",
    title: "Cloud Study Jam",
    type: "Study Jam",
    start: "2026-09-20T17:00:00+05:30",
    end: "2026-09-20T18:30:00+05:30",
    mode: "Online",
    venue: "Online",
    summary: "Deploying a first web app to the cloud, together.",
    description: "A guided lab night on deploying a simple web app.",
    agenda: [],
    speakers: [{ name: "Basavangudi Basava", role: "AI/ML Lead" }],
    registerUrl: "https://example.com/register/cloud-study-jam",
  },
  {
    slug: "hello-gdg-rvce",
    title: "Hello, GDG RVCE",
    type: "Talk",
    start: "2026-08-28T16:40:00+05:30",
    end: "2026-08-28T17:40:00+05:30",
    mode: "In person",
    venue: "Civil Seminar Hall, RVCE",
    summary: "Our welcome session for first-years: who we are and what the year looks like.",
    description: "The kick-off session for the year.",
    agenda: [],
    speakers: [{ name: "Attiguppe Adolf", role: "GDG Lead" }],
    registerUrl: "https://example.com/register/hello",
  },
  {
    slug: "solve-for-campus",
    title: "Solve for Campus",
    type: "Hackathon",
    start: "2026-03-14T17:00:00+05:30",
    end: "2026-03-15T17:00:00+05:30",
    mode: "In person",
    venue: "Chemical Seminar Hall, RVCE",
    summary: "24 hours of building fixes for everyday campus problems.",
    description: "An overnight hackathon about campus life.",
    agenda: [],
    speakers: [{ name: "Organising team", role: "GDG on Campus RVCE" }],
    registerUrl: "https://example.com/register/solve-for-campus",
  },
];

/** Upcoming vs past is decided at build time (static site, rebuilt when data changes). */
export function splitEvents(now = new Date()) {
  const upcoming = events
    .filter((e) => new Date(e.end) >= now)
    .sort((a, b) => +new Date(a.start) - +new Date(b.start));
  const past = events
    .filter((e) => new Date(e.end) < now)
    .sort((a, b) => +new Date(b.start) - +new Date(a.start));
  return { upcoming, past };
}

export function getEvent(slug: string) {
  return events.find((e) => e.slug === slug);
}

const tz = "Asia/Kolkata";
export const fmtDay = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: tz }).format(new Date(iso));
export const fmtLongDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: tz }).format(new Date(iso));
export const fmtTime = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: tz }).format(new Date(iso)).toUpperCase();
export const fmtMonthYear = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { month: "short", year: "numeric", timeZone: tz }).format(new Date(iso));

export type TeamGroup = "Chapter" | "Development & Open Source" | "AI/ML & Cloud" | "Research" | "Contests & CTFs";
type LinkLabel = "LinkedIn" | "GitHub" | "LeetCode";

export type Member = {
  name: string;
  role: string;
  team: TeamGroup;
  bio: string;
  accent: Accent;
  links: { label: LinkLabel; href: string }[];
};

// sample people and placeholder links. Everyone has LinkedIn; open source leads also have GitHub;
// the competitive programming lead also has LeetCode.
const li = (h: string) => ({ label: "LinkedIn" as const, href: `https://example.com/${h}-linkedin` });
const gh = (h: string) => ({ label: "GitHub" as const, href: `https://example.com/${h}-github` });
const lc = (h: string) => ({ label: "LeetCode" as const, href: `https://example.com/${h}-leetcode` });

export const team: Member[] = [
  { name: "Attiguppe Adolf", role: "GDG Lead", team: "Chapter", accent: "blue", links: [li("adolf")],
    bio: "Third-year ISE and keeper of the chapter calendar. Has never met a free Saturday they couldn't turn into a workshop." },
  { name: "John Doe", role: "Events Lead", team: "Chapter", accent: "green", links: [li("johndoe")],
    bio: "Knows which seminar hall has working sockets and which projector needs a gentle tap. A genuine superpower here." },

  { name: "Sakleshpur Satisha", role: "Development Lead", team: "Development & Open Source", accent: "blue", links: [li("satisha"), gh("satisha")],
    bio: "Ships side projects faster than they can name them. Currently working on final_final_v7." },
  { name: "Pattangere Partha", role: "Development Lead", team: "Development & Open Source", accent: "red", links: [li("partha"), gh("partha")],
    bio: "Has rebuilt the same to-do app in six frameworks. The to-do list itself remains untouched." },
  { name: "Who Dis", role: "Open Source Lead", team: "Development & Open Source", accent: "yellow", links: [li("whodis"), gh("whodis")],
    bio: "Final-year CSE with more merged pull requests than unread emails. Will help you find your first good first issue." },
  { name: "Koramangala Kavya", role: "Open Source Lead", team: "Development & Open Source", accent: "green", links: [li("kavya"), gh("kavya")],
    bio: "Reads changelogs for fun. Believes a good README is an act of kindness, and has gentle notes on yours." },

  { name: "Basavangudi Basava", role: "AI/ML Lead", team: "AI/ML & Cloud", accent: "yellow", links: [li("basava")],
    bio: "Turns scary papers into friendly Study Jams. Once asked a model to explain a joke and is still waiting for the punchline." },
  { name: "Jayanagar Jagdish", role: "Cloud Computing Lead", team: "AI/ML & Cloud", accent: "blue", links: [li("jagdish")],
    bio: "Runs on filter coffee and free-tier credits. Ask them about Kubernetes at your own risk." },
  { name: "Hebbal Harish", role: "Cloud Computing Lead", team: "AI/ML & Cloud", accent: "green", links: [li("harish")],
    bio: "Has deployed hello world to more regions than they've visited. Billing alerts always on, no exceptions." },

  { name: "Doddaanekundi Devaraj", role: "Research Lead", team: "Research", accent: "red", links: [li("devaraj")],
    bio: "Reads papers so you don't have to, then convinces you to read just one. Forty tabs open, all of them important." },
  { name: "Malleshwaram Manju", role: "Research Lead", team: "Research", accent: "yellow", links: [li("manju")],
    bio: "Turns a 'what if' into an experiment by Friday. Their lab notebook is tidier than most of our code." },

  { name: "Richmond Town Ravi", role: "Competitive Programming Lead", team: "Contests & CTFs", accent: "red", links: [li("ravi"), lc("ravi")],
    bio: "Solves a problem before breakfast every day. Still calls every hard problem \"just a greedy one\"." },
  { name: "Yelahanka Yamuna", role: "Cybersecurity Lead", team: "Contests & CTFs", accent: "blue", links: [li("yamuna")],
    bio: "Breaks things for a living, politely and with permission. Please stop using password123. Yes, you." },
];

export const teamGroups: { name: TeamGroup; blurb: string }[] = [
  { name: "Chapter", blurb: "Keep the lights on, the calendar full and the halls booked." },
  { name: "Development & Open Source", blurb: "Run the build workshops and get your first pull request merged." },
  { name: "AI/ML & Cloud", blurb: "Study Jams, models and the servers they run on." },
  { name: "Research", blurb: "Paper reading groups and turning ideas into experiments." },
  { name: "Contests & CTFs", blurb: "Coding contests and capture-the-flag nights. Bring snacks." },
];

/* ---------- Club verticals (Home) ---------- */
export type VerticalId = "dev" | "cp" | "ai" | "cloud" | "security" | "research" | "oss" | "ops";
export type Vertical = {
  id: VerticalId;
  title: string;
  accent: Accent;
  tagline: string;
  learn: string[];
  starter?: { label: string; slug: string };
  /** where the background guide enters from and leaves to (screen-relative, -1..1) */
  from: [number, number];
  to: [number, number];
};

export const verticals: Vertical[] = [
  {
    id: "dev", title: "Development", accent: "blue",
    tagline: "Web and app development, from your first page to apps people actually use.",
    learn: ["HTML, CSS, JavaScript, React and Next.js", "Android with Kotlin, and Flutter", "Shipping and maintaining real projects"],
    starter: { label: "Flutter from Zero", slug: "flutter-from-zero" },
    from: [1, 0.2], to: [-0.85, -0.85],
  },
  {
    id: "cp", title: "Competitive Programming", accent: "red",
    tagline: "Sharpen problem solving with weekly contests, upsolving sessions and mock interviews.",
    learn: ["Data structures and algorithms", "Contest strategy and time management", "Interview-style problem solving"],
    from: [-1, 0.2], to: [0.85, -0.85],
  },
  {
    id: "ai", title: "AI / ML", accent: "yellow",
    tagline: "Understand how models learn, then build with them in your own code.",
    learn: ["Python and notebooks", "ML fundamentals and evaluation", "Building with generative AI APIs"],
    starter: { label: "Gemini API Study Jam", slug: "gemini-api-study-jam" },
    from: [-1, 1], to: [0.85, -0.85],
  },
  {
    id: "cloud", title: "Cloud", accent: "green",
    tagline: "Deploy what you build so anyone with a link can use it.",
    learn: ["Linux and the command line", "Containers and serverless", "Deploying and monitoring an app"],
    from: [1, 1], to: [-0.85, -0.85],
  },
  {
    id: "security", title: "Cybersecurity", accent: "blue",
    tagline: "Learn how systems break so you can build ones that don't. Ethical hacking only.",
    learn: ["Web security basics and the OWASP Top 10", "Capture-the-flag practice", "Secure coding habits"],
    from: [-1, -0.2], to: [0.85, 0.85],
  },
  {
    id: "research", title: "Research", accent: "red",
    tagline: "Read papers together, run experiments and turn good ideas into publications.",
    learn: ["Reading and presenting papers", "Designing experiments", "Writing for conferences and journals"],
    from: [1, -0.4], to: [-0.85, 0.85],
  },
  {
    id: "oss", title: "Open Source & Development", accent: "yellow",
    tagline: "Contribute to real projects, find your first issue and get your pull requests merged.",
    learn: ["Git and GitHub workflows", "Finding good first issues", "Open source programs and mentorship"],
    starter: { label: "From Campus to Open Source", slug: "campus-to-open-source" },
    from: [-1, 0.6], to: [0.85, -0.85],
  },
  {
    id: "ops", title: "Events & Operations", accent: "green",
    tagline: "The team behind every event: planning, venues, logistics, design and outreach.",
    learn: ["Planning and running events", "Sponsorship and partnerships", "Design, social media and outreach"],
    starter: { label: "Build-a-thon 2027", slug: "build-a-thon-2027" },
    from: [1, 0.8], to: [-0.85, -0.85],
  },
];
