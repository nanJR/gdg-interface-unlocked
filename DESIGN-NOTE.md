# Design note: GDG on Campus RVCE

**Interface Unlocked entry, by Rohan N K (solo).** Pages: Home, Events (with an event detail page), Team. Phone layouts for every page, and both light and dark themes.

## Idea: soft neo-brutalism
A student developer club should feel handmade and friendly, not corporate. So the site uses 2px outlines, flat offset shadows and pill shapes, which is the "neo-brutalist" look. It's toned down with pastel fills, rounded corners and generous spacing so it stays calm to read. The `{ }` braces around each page's main title are the signature element. They say "developers" without needing a picture, and they appear only once per page so they keep their impact.

## Colour with a job
The four Google colours are used consistently, and each one means something:
**blue = Workshop, red = Hackathon, yellow = Talk, green = Study Jam.** The same colour follows an event everywhere: the hero deck, filter chips, tags, cards, the timeline and the detail page. Bright colours are only used for shapes and borders. Text always sits on a pastel fill or the page surface, and every pair passes WCAG AA contrast. Dark mode is a real charcoal theme with pastel accents, not an inverted copy.

## Structure
- **Home:** a `<GDG RVCE>` welcome heading framed by the two halves of the official mark, a hero with a shuffling four-card event deck ("Next up" + Register), upcoming events, a stats strip that counts up once (25+ events, 400+ members, 6+ bootcamps, 5+ awards), **eight club verticals**, the latest recap, a journey timeline, an FAQ adapted from the chapter's recruitment FAQ, and "Find us online" links to the real chapter page, Instagram, LinkedIn and GitHub.
- **Events:** search, type chips (which can be deep-linked with `?type=`), and an Upcoming/Past toggle. All results use the same card.
- **Team:** a playful "core_team.exe" dialog, then members grouped by team. Avatars use the official GDG on Campus photo-frame template, with initials in place of photos.
- **One card component** is reused across all three pages, so the site feels like one system.
- **Background:** the empty side margins hold see-through objects: little terminal windows and prompt tiles with a blue-violet-red frame (a nod to command-line tools like the Gemini CLI) typing short club commands, and line doodles from the GDG brand guide (globe, circles, arches, arrow, `//`, braces, puzzle piece, quotes). They draw in on scroll, and each one has its own tiny, slow idle motion: the globe turns, the star spins, braces rock. Your cursor nudges them away only a little, and they spring back. The terminals type with a blinking cursor. Hidden on phones, and still under reduced motion.
- **Edges:** the header and footer run the full width. The chapter lockup sits at the far left and "Hosted at" + the RVCE logo at the far right.
- **Venues:** on-campus events are in the Civil, MCA, Chemical and ETE Seminar Halls. Everything else is sample data.
- **Phones** get a bottom tab bar instead of a hamburger menu, because there are only three pages and thumbs reach the bottom of the screen.

## Motion (Material easing, ~0.3s hovers, transform/opacity only)
1. **Intro.** Four dots drop in and bounce, then stretch into the four pills of the GDG mark, and the official logo fades in. It's under 1.5s, plays once per session, and a tap or any key skips it. People who prefer reduced motion never see it.
2. **Hero deck.** This is the only thing that moves by itself. It can be paused, it pauses on hover, focus and in hidden tabs, and it stays still under reduced motion.
3. **Vertical guides.** Each of the eight verticals (Development, Competitive Programming, AI/ML, Cloud, Cybersecurity, Research, Open Source & Development, Events & Operations) has an original four-colour icon. As a vertical scrolls into view, a large translucent copy glides in from a screen edge to the empty side of the text. As you scroll past, it shrinks, drifts to a corner and fades out. It's tied to scroll position, sits beside the text (fully visible only when its vertical is centred on wide screens), ignores clicks, and is turned off under reduced motion. On phones a faint still copy sits behind each vertical instead. These shapes are original drawings, and the AI/ML sparkle borrows only the Gemini CLI's blue-violet-red colours. We used no product logos, so nothing implies an official Google product.
4. **Sunset and sunrise.** The site always opens in the visitor's system theme. Switching to dark plays a sunset: the sun appears in the upper right and sets along an arc, down past the right-hand margin and off the bottom-right corner, while night falls from the top of the page. Once the sun has passed the halfway point, a crescent moon drops in from above, settles beside the welcome heading, then fades. Switching to light is a sunrise from the other side, as in the real sky: the sun comes up from the bottom-left corner and arcs across to the upper right while daylight sweeps across the page. The sun and moon are big, translucent and pass behind the text. It's built with the View Transitions API (clip-path wipes plus two animated layers), takes about 2s, and is instant in older browsers and under reduced motion.
5. **Page changes.** Like a phone's app switcher: the page zooms out into a card, slides sideways while the next page slides in, then zooms back up. Going right in the nav slides left, and going back slides the other way. At the same time the active nav pill shrinks to a dot, travels to the new tab and grows again, changing colour on the way (blue Home, red Events, green Team). View Transitions API again, under 0.9s, and skipped under reduced motion.
6. **G-D-G head tilts.** A small easter egg in the welcome heading. Click the first G and it leans its head onto the D. Click the D and the G straightens while the D leans. Click the last G and it nods off, then shakes itself awake with a quick, smooth left-right wobble. It only happens on click, rotates the letters and nothing else, and is off under reduced motion.
7. **Team title.** "Meet the core team" types itself out with a blinking cursor. The full text is laid out from the start, so nothing shifts, and screen readers read it in one go.

## Accessibility
Skip link, visible 3px focus rings, every control at least 48px tall, alt text on logos, decorative shapes hidden from screen readers, `aria-current` on navigation, and reduced-motion support throughout. axe-core reports zero WCAG 2.1 A/AA violations on every page in both themes. Tested at 320, 360, 390, 768, 1024, 1440, 1920 and 2560px with no horizontal scrolling.

## Rules we followed
Official GDG logo files used unaltered (the colour mark, its dark-background version in dark mode, and the outlined version). On Home, the two halves of the mark frame the chapter name as `<GDG RVCE>`: the original file is cropped by a fixed-width container (so switching theme never shifts the letters), never redrawn or recoloured, and the complete mark stays in the header, intro and footer. The RVCE logo appears only as a small "Hosted at" mark in the footer. The footer says GDG RVCE is an independent student group, not linked to Google, and that this is not an official Google product. Fonts, icons and logos are credited in the README. All data is sample data, and there is no backend, analytics, RSVP counter or comments.

## Built with
Next.js 15 (static export), React 19, Tailwind CSS 4, lucide-react, and Google Sans Flex and Google Sans Code (SIL OFL), deployed on Vercel.
