# Portfolio design direction

Source: the supplied portfolio reference and the user's explicit dark-theme brief.

- Reading: a portfolio for collaborators and employers, using oversized editorial type and asymmetric compositions.
- Dials: ENERGY 3 / RHYTHM 3 / MOTION 2.
- Canvas: #090d16; slightly lighter solid surfaces distinguish work and experience sections.
- Voice: data science leads and software engineering is the proof it ships; both roles carry equal weight in the title. Claims come from the experience list only. Employers are named in that list, never used as a headline.
- Hero: the title sits on a full-width stage in the portrait's own teal (#3d676c with its paper grain), with the illustration cut out on the right and running off the bottom edge. The ampersand takes the canvas color, not violet. Below 600px the illustration moves under the text. Outside this stage, teal appears only as the software engineer color in the role rows and as the contact stage that closes the page.
- Skill line: eight tools with their logos in one small, muted, still row under the hero, without boxes; it wraps on small screens.
- Role rows (About): four roles in oversized type on full-width rows. With a mouse, the row in use fills with its own color (white student, violet data scientist, teal software engineer, orange teaching assistant) while one card travels between rows; keyboard focus opens rows the same way. On touch and small screens every role is shown with its card, without the colored fill. The portrait is not repeated here.
- Tech stack: two flat fields, violet for analysis and grey for build, slide together once and share a middle holding the tools used for both. Every tool is visible at once, with no tabs or cards. On small screens the fields stack and overlap vertically; under reduced motion they are already together.
- Accent: violet marks data science, the line through the experience, and the one part that matters in a drawing; no ambient colored glow.
- Type sizes: body copy 15px, supporting text 14px, metadata never below 13px; display tracking stays near -0.04em.
- Typography: the existing Inter face has the neutral, open forms needed for the reference's large tightly spaced role title; one family reduces font overhead.
- Layout: a short introduction, then evidence, then skills. Hero with the skill line, role rows (About), experience path, a row of project strips, four capabilities (data science as a full-width panel, three cards below), tech stack, a teal contact stage, and a footer. The footer is a flat violet field pinned under the contact stage, which lifts off it like a curtain; it holds the profiles and CV as very large links, and dims the others while one is hovered. The navigation follows the same order. The role rows link to the exact entry they name.
- Shared column: from 900px up, section intros and the dates of earlier roles all start on one right-hand column (`--aside`).
- Section headings stand alone, without a label above them.
- Spacing: generous hero breathing room, a compact project row, then the skills before the contact stage.
- Contact: the page closes on the hero's teal paper, with a short form (name, email, message) on the shared column and a white button; messages go to Telegram through `/api/contact`, with email as the fallback.
- Cards: the capability grid is explicitly requested and its accent card identifies the primary focus.
- Portrait: the illustration supplied by Nabeel, in its original colors and without its background, so it stands directly on the stage. The hair always stays whole.
- Projects: seven flat strips, each in a color taken from the project's own screen, with its name set vertically. The strip in use (pointer, click, or keyboard) widens to a 1.9 screenshot, one sentence, its tools, and a link that says where it goes (site, source, or screenshot); one is always open. On small screens the strips lie flat and open downward.
- Drawings: the three smaller capabilities each open with one line drawing in the same ink (a page and its phone version, linked tables, a button being drawn) with a short movement on hover, none under reduced motion.
- Page not found: the same teal stage at full height, one large line, and the ways back.
- Icons: Lucide arrows mark outbound destinations and directional navigation.
- Data as material: the portrait breaks into three clusters of its own colors and gathers again (once on load, then on click), and the pointer opens it to show the points underneath; at rest no loose points remain, and the violet data science panel runs a real k-means in the browser that visitors can add points to. The plot uses only the panel's ink; groups differ by marker shape, never by color. Both show their finished state without movement under reduced motion.
- Experience: one line runs from today back to 2023 and is drawn as the page scrolls. The five main roles alternate left and right, each opening with the role and employer in one small bright line (20px at most), then the dates, then one plain sentence about the result as the largest text; every role shows its details, and only the role at reading height is lit: colors change, nothing opens or moves while the page scrolls. Earlier roles and education close the line as single short entries. Details are two to four plain points taken from the CV or internship report, plus tools; teaching lists every course with its own dates. Internships are named as such. Under reduced motion every role is lit and the line is complete. Points lead with who benefits and how; screen, page, and endpoint counts are not selling points. Figures appear only where a source backs them (the internship report or the project repositories); company results stay relative, with no model names, absolute scores, or configurations.
- Motion: short hover feedback and the unfolding roles and projects clarify interactivity; scrolling never shifts the layout; respect reduced motion.
- Color tokens: repeated colors are variables at the top of `globals.css`; a color used once may stay with its component.
- Type is in rem and layout breakpoints in em, so the page follows the browser's own text size; widths, gaps, and icons stay in px. High-contrast mode keeps the plot and role cards in their colors and outlines the project strips.
- Images on the page are written as `new URL(…, import.meta.url)`, so each file gets a hashed address and can be cached for good.
- Header: on the hero the wordmark and plain text links stand directly on the teal, with no bar. Once the page scrolls they stay in view on a solid canvas bar; the section at reading height is underlined. No glass, no pill.
- Content: existing repository is the source for projects, roles, dates, and social destinations. Counts come from listed projects and courses taught. No unsupported client totals or testimonials.
- Responsive layout: stacked mobile, two-column tablet, project strips side by side on wide screens; below 900px a white Menu button opens a full-screen teal menu with large section names and the CV. On small screens a tapped project strip stays under the finger while it opens.
- Explicit brief takes precedence over filter defaults for the dark theme, capability grid, rounded corners, and Lucide library.
- Skills were supplied and already present; no installation or entry-file changes are required for this task.
