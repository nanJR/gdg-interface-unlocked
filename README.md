# GDG on Campus RVCE: Interface Unlocked Submission by Rohan N K

My entry for **Interface Unlocked**, the GDG RVCE UI challenge. It has three pages (Home, Events and Team) plus an event detail page. Every page has a phone layout and both light and dark themes.

- **Live site:** https://gdg-interface-unlocked.vercel.app/
- **Design note:** [DESIGN-NOTE.md](./DESIGN-NOTE.md) (one page)
- **Screenshots:** [`docs/screenshots`](./docs/screenshots)

| Home | Events | Team |
| --- | --- | --- |
| ![Home, light](docs/screenshots/home-desktop-light.png) | ![Events, light](docs/screenshots/events-desktop-light.png) | ![Team, light](docs/screenshots/team-desktop-light.png) |
| ![Home, dark](docs/screenshots/home-desktop-dark.png) | ![Events, dark](docs/screenshots/events-desktop-dark.png) | ![Team, dark](docs/screenshots/team-desktop-dark.png) |

| Phone: Home | Phone: Events | Phone: Event detail | Phone: Team |
| --- | --- | --- | --- |
| ![Home on a phone](docs/screenshots/home-phone-light.png) | ![Events on a phone](docs/screenshots/events-phone-light.png) | ![Event detail on a phone, dark](docs/screenshots/event-phone-dark.png) | ![Team on a phone, dark](docs/screenshots/team-phone-dark.png) |

| Sunset into dark mode | The moon drops in | Sunrise back to light |
| --- | --- | --- |
| ![The sun setting past the right-hand margin while night falls down the page](docs/screenshots/theme-sunset.png) | ![The crescent moon settled beside the welcome heading](docs/screenshots/theme-moon.png) | ![The sun rising from the left while daylight sweeps across](docs/screenshots/theme-sunrise.png) |

## What's on each page

- **Home**
  - An intro animation that plays once per session.
  - A `<GDG RVCE>` welcome heading framed by the two halves of the official mark. Click the letters G, D and G to make them tilt, and click the last G to see it shake itself awake.
  - The Chrome dino hops onto the D in "GDG" three times, squashing it a little lower each time, looks around, and gets launched off-screen when the D springs back (once per visit). On desktop it also leans in, see-through, from the left edge 15 to 23 seconds after the page opens and then every 40 to 70 seconds, and blinks at you. Both are skipped under reduced motion.
  - A shuffling "Next up" event deck, with a "Starts in" countdown on the next event. It shows days, hours and minutes, with no ticking seconds, and disappears once the event starts.
  - Upcoming events.
  - A stats strip that counts up.
  - The eight club verticals, with scroll-linked guide shapes.
  - The latest recap and a journey timeline.
  - An FAQ.
  - Links to the chapter page, Instagram, LinkedIn and GitHub.
- **Events**
  - Search, plus type filter chips (Workshop, Hackathon, Talk and Study Jam) that can be linked to directly with `?type=`.
  - An Upcoming/Past toggle.
  - An event detail page with an "Add to calendar" (.ics) download.
- **Team:** a "core_team.md" dialog that types out "Meet the core team", then the 13 leads in five groups: Chapter (GDG Lead, Events Lead), Development & Open Source, AI/ML & Cloud, Research, and Contests & CTFs. The Development & Open Source leads sit in a row you can scroll sideways with arrow buttons or a swipe. Each card has a photo frame from the official GDG on Campus template (initials in place of photos), a short bio, and links: LinkedIn for everyone, GitHub for the development and open source leads, LeetCode for the competitive programming lead.
- **Everywhere**
  - **Theme switch:** the site opens in your system theme. Switching to dark plays a sunset (the sun sinks off the bottom-right corner, night falls down the page and the moon drops in), and switching back plays a sunrise from the left.
  - **Page changes:** they zoom out and slide like a phone's app switcher.
  - **Bottom tab bar on phones**, and the header shortens to "GDG on Campus RVCE" so the name never gets cut off.
  - **Background shapes on wide screens:** quiet, see-through shapes fill the side margins. Some are little terminal windows typing club commands, and some are line doodles from the GDG brand guide. Each one has a tiny, slow animation of its own, and they lean away from your cursor just a little.

Event venues are the Civil, MCA, Chemical and ETE Seminar Halls at RVCE. Events run on weekdays and start at 4:40 PM or 5 PM IST (only the start time is shown). The event names, dates, people and profile links are sample data.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to ./out
npm start       # serve ./out locally
```

**Stack:** Next.js 15 (static export), React 19, Tailwind CSS 4, TypeScript and lucide-react. There is no backend, no analytics, no tracking and no cookies. Pushing to `main` deploys to Vercel.

## Where things live

| Path | What it is |
| --- | --- |
| `app/` | The pages: `page.tsx` (Home), `events/`, `events/[slug]/`, `team/`, and the global styles in `globals.css` |
| `lib/data.ts` | All sample content in one place: events, team, verticals |
| `components/EventCard.tsx`, `ui.tsx` | The one card component, plus the tags, buttons and headings used on every page |
| `components/TeamCard.tsx`, `TeamScroller.tsx` | Team member cards and the sideways-scrolling row |
| `components/EventDeck.tsx` | The shuffling hero deck (pausable, still under reduced motion) |
| `components/Welcome.tsx` | The `<GDG RVCE>` heading and the clickable letter tilts |
| `components/Dino.tsx` | The Chrome dino: the Pixar-style hop on the D (one sampled Web Animations timeline) and the see-through peek from the left |
| `components/Countdown.tsx` | The "Starts in" countdown on the next-up card |
| `components/Backdrop.tsx` | Background shapes in the side margins (terminals and brand-guide doodles) |
| `components/Verticals.tsx` | The eight verticals and their scroll-linked guide shapes |
| `components/ThemeToggle.tsx` | The sunset/sunrise theme switch (View Transitions API, animations in `globals.css`) |
| `components/RouteTransitions.tsx` | App-switcher page changes and the travelling nav pill |
| `components/Intro.tsx`, `Stats.tsx`, `Faq.tsx`, `TypeTitle.tsx` | The intro, the count-up stats, the FAQ and the typed Team title |

## Accessibility

- **Navigation:** a skip link, visible focus rings, `aria-current` on the nav, and every control at least 48px tall.
- **Images and shapes:** alt text on logos, and decorative shapes are hidden from screen readers.
- **Motion:** with reduced motion turned on, nothing moves by itself. The intro, theme sweep, page transitions, background animations and the dino are all switched off. Each dino peek lasts under 5 seconds and never runs in a background tab.
- **Screen readers:** the countdown is read as a sentence ("1 day, 19 hours, 55 minutes"), and the dino is decorative and hidden from them.

## Credits

- **GDG logo, photo frames and doodles:** the official GDG on Campus brand guide. The logo files are never redrawn or recoloured. On Home, the two halves of the mark wrap the chapter name like code brackets.
- **RVCE logo:** RV College of Engineering. It is used unaltered in the footer only ("Hosted at").
- **Dino:** the Chrome dino, the T-rex from Chrome's offline game, © Google. It is used as a mascot (redrawn from its pixel grid), with the chapter leads' OK. It is a mascot, not a product logo.
- **Type:** Google Sans Flex and Google Sans Code via Google Fonts (SIL Open Font License 1.1).
- **Icons:** Lucide (ISC License), including the Instagram, LinkedIn and GitHub marks on Home.
- **Illustrations:** the vertical icons, terminal windows, scroll guides, intro animation and sunset/sunrise theme switch were drawn for this project. The terminal frame's blue-violet-red gradient is a nod to command-line tools like the Gemini CLI. No product logo is used.
- **Built with:** Next.js, React and Tailwind CSS. Hosted on Vercel.

GDG on Campus RVCE is an independent student community, and this site is not an official Google product. Our activities and the opinions expressed here should in no way be linked to Google, the corporation.
