# VASU.GOLI — Portfolio redesign

Design approved for implementation. The existing site still uses GSAP.

## Visual direction

Center a compact, left-aligned document in a 640px column. Use monochrome typography, thin rules, underlined links and dotted leaders. Keep the surrounding whitespace clear for project previews. Avoid decorative cards, gradients, glows and forced scrolling.

- Allow 64px above the desktop header and 20px horizontal padding on mobile.
- Use 28px section spacing, 1px dividers and a minimum row height of 26px.
- Follow the system theme on first visit. Remember manual changes and apply the saved theme before first paint.

| Color | Light | Dark |
| --- | --- | --- |
| Background | #FAFAF8 | #111110 |
| Primary text | #181818 | #EAEAE6 |
| Secondary text | #666666 | #999995 |
| Dotted leaders | #AAAAAA | #555552 |
| Dividers | #555555 | #777773 |
| Hover | #000000 | #FFFFFF |

## Typography

Self-host genuine italic faces and disable synthetic styles. Use upright headings and labels to make the italic content easy to scan.

| Element | Family | Style | Size |
| --- | --- | --- | --- |
| Intro name | Space Mono | Bold italic | Fit viewport |
| Header name | Space Mono | Bold italic | 22px |
| Role and links | Space Mono | Italic | 14px |
| Introduction | Space Mono | Regular with italic emphasis | 14px |
| Section headings | Space Mono | Bold uppercase | 13px |
| Project names | Space Mono | Bold italic | 14px |
| Project descriptions | Space Mono | Regular | 14px |
| Labels and row numbers | IBM Plex Mono | Medium | 13px |
| Values and project technologies | IBM Plex Mono | Italic | 14px |
| Live clock | IBM Plex Mono | Medium | 14px |
| Intro percentage | IBM Plex Mono | Italic | 14px |
| Footer | IBM Plex Mono | Italic | 12px |

## Intro and motion

Play once per browser session. Render the page behind the intro so it is ready when the name settles. Provide a keyboard-accessible skip action. With reduced motion enabled, show the finished page immediately.

| Time | Anime.js sequence |
| --- | --- |
| 0–150ms | Center a large muted **_VASU.GOLI_** with a small percentage underneath. |
| 150–1250ms | Clip the foreground color inside the letters from left to right. Synchronize the fill with a three-digit counter from 000% to 100%. |
| 1250–1400ms | Hold briefly and fade out the counter. |
| 1400–2100ms | Shrink and translate the name into its measured header position using FLIP. |
| 1800–2500ms | Reveal the introduction line by line, draw rules and reveal labels, dots and values in sequence. |

The counter represents animation progress. Measure the name after the font loads and allow room for italic overhang. Replay returns to the top and restarts the sequence without reloading the page.

## Page in reading order

### 1. Header

Place the theme toggle opposite the name. Keep the introduction short.

**_VASU.GOLI_**  
_Software Engineer_

_GitHub · LinkedIn · X · Resume ↗_

I build things for the web.  
From _APIs to interfaces_, sometimes I make them _move._

Open the header resume in a new tab. Move external arrows diagonally on hover and keyboard focus.

### 2. Profile

| Label | Value |
| --- | --- |
| Role | Software Engineer |
| Location | India |
| Local time | HH:mm:ss IST |
| Focus | Full Stack, System Design |
| Languages | TypeScript, Python, Java |
| Interests | AI, Automation, Open Source |
| Status | Open to opportunities |

Use Asia/Kolkata regardless of visitor location. Update only the clock once per second. Avoid announcing every tick to screen readers.

Build rows with CSS Grid. Keep the label and decorative dots on the first line. Right-align wrapped values and keep phrases such as “Open Source” together where space allows.

### 3. Selected projects

Use full-width rows with dotted leaders and no column headings. Calculate the count and row numbers from the data.

```text
SELECTED PROJECTS                              (03)

01  StudyHub ............ React, Flask, MongoDB   +
02  CampusFinds ......... React, Flask, MongoDB   +
03  ClassTrack .............. React, TypeScript   +

    View all projects ↗
```

- Show a floating screenshot on hover or keyboard focus when the outer margin has enough room. Keep it clear of the text.
- Toggle a full-width panel immediately below the selected row. Allow one open project at a time. Change + to − and hide duplicate previews.
- Include a brief description, screenshot, full stack, source link and verified live demo when available. Use existing project data and repository links.
- On narrow screens, move technologies beneath the project name. On touch devices and narrow screens, show screenshots inside expanded details.
- Link “View all projects” to the GitHub repositories list.

### 4. Tech stack

Use separate dotted rows. Hovering or focusing a technology highlights matching projects.

| Category | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Tailwind CSS |
| Backend | Python, Flask |
| Database | MongoDB |
| Animation | Anime.js |
| Tools | Git, GitHub, Vite |

### 5. Education

Show **SRKR Engineering College** with dotted leaders, expected graduation year **2027** and a + toggle. Place Bhimavaram, India underneath. Expand to show **CGPA 7.6/10**, graduation year and confirmed degree details. Keep future entries in reverse chronological order. Omit the empty experience section.

### 6. Currently

Keep four dotted rows. These values are draft copy pending confirmation.

| Label | Draft value |
| --- | --- |
| Building | Personal Portfolio |
| Learning | System Design |
| Exploring | AI & Automation |
| Looking for | Internship Opportunities |

### 7. Contact and footer

- Link vasugoli205@gmail.com via mailto. Add a separate copy button with brief “Copied!” feedback after a successful copy.
- Link [GitHub](https://github.com/Vasugoli), [LinkedIn](https://www.linkedin.com/in/goli-vasu-7769bb2b9/) and [X](https://x.com/vasu00658).
- Offer a direct download of the existing resume PDF. Replace the old contact form with these rows.
- Show the current copyright year and Vasu Goli, Back to top, repeated social and resume links, and Replay intro ↻.

## Implementation checklist

- [ ] Record the existing build size and performance. Upgrade React, TypeScript, Tailwind, Vite and related packages to compatible stable releases. Align local and CI Node versions and commit the updated lockfile.
- [ ] Replace GSAP, its plugins and the scroll observer with Anime.js and native scrolling. Clean up timelines, listeners and timers on unmount.
- [ ] Centralize content in src/data/portfolio.ts. Build reusable dotted rows, dividers, accessible disclosures, theme toggle, clock and preview components.
- [ ] Implement both themes and responsive layouts before adding motion. Keep the page usable if animation fails.
- [ ] Animate dividers in 350ms, dots in 300ms, previews in 200ms, project panels in 350ms and education in 300ms. Use 250ms for theme changes, 150ms for links and 200ms for copy feedback.
- [ ] Optimize fonts and screenshots. Reserve image dimensions, lazy-load previews and favor transform and opacity animations.
- [ ] Add description and social sharing metadata. Preserve GitHub Pages deployment under /portfolio/ and use base-aware asset paths.
- [ ] Test keyboard navigation, visible focus, disclosure states, contrast, reduced motion, skip and replay, theme persistence, time zone, copy feedback and all links.
- [ ] Verify mobile wrapping, desktop preview placement and intro alignment after resizing. Run TypeScript checks and the production build.
- [ ] Measure the production site on mobile and desktop. Target Lighthouse scores of 95+ for performance, accessibility and SEO, LCP under 2.5s and CLS below 0.1. Record actual results.

## Before publication

- Confirm degree and specialization before displaying B.Tech or Computer Science.
- Confirm the four Currently entries.
- Obtain accurate screenshots for all three projects and verify any live demo URLs.
