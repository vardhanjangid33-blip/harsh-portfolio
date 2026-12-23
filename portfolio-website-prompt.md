# Build my portfolio website

I'm Harsh Vardhan Jangid, a UI/UX and product designer from Jaipur. I'm a fresher looking for full-time roles and freelance work. Build my one-page portfolio from my finished Figma design, then add light, game-like animation to it.

I'm a designer, not a developer. Talk to me in simple Hinglish (Roman script), avoid jargon, and tell me exactly what to click or run. All text on the website stays in English.

## 1. What success looks like

- The page matches my design at 1440px and 390px wide.
- It feels like a small, fun game: things peel, stick, open, drop and can be dragged.
- It stays smooth, clean and quick on an ordinary phone. Animation never gets in the way of reading my work.
- A recruiter who scrolls fast still sees everything.

## 2. Files I'm giving you

Everything is in the `design/` folder. Look at both reference images before writing any code.

```
design/
  reference/  desktop-1440.png, mobile-390.png     <- how the page must look
  images/     me-cutout.png, roadmate.png, milktrack.png,
              myclinic.png, furniture-store.png, healthy-lifestyle.png,
              graphic-black-friday.png, graphic-grasp-logo.png,
              graphic-sticky-smash-post.png, graphic-be-the-change.png,
              sticky-smash-screen.svg
  desk/       controller, sticky-note, book, phone, sketchbook, pencil,
              weekly-plan, code-tag, jaipur-ticket, macbook, keyboard,
              mouse, ipad, glasses (all .svg) and photo-print.png
  ui/         flower-artboard.svg, paperclip.svg
```

File names may have a suffix such as `@2x`. If a file is missing, tell me its name. Don't replace it with a stock or AI image.

Figma file (homepage, Variant 1 only): https://www.figma.com/design/7bc55MrHhix2X1IGRNpxKk
Desktop frame `4:2`, mobile frame `4:232`. If the Figma connection is available, use it only for details you can't get from the reference images. My free plan allows very few reads each month. Never edit my Figma file.

## 3. Ask me before you start

Ask these together, then start building with clear placeholders for anything I don't have yet:

1. My email address
2. My LinkedIn link
3. My resume PDF
4. A link for the Healthy Lifestyle project
5. Whether the MyClinic link in section 6 is the right one
6. "What I build with" shows Lovable twice and ChatGPT twice. Should two of them change?

Keep all links in one small file, so I can change them easily.

## 4. Tech

- Vite + React + TypeScript, with plain CSS and CSS variables
- GSAP for all animation, with only the ScrollTrigger and Draggable plugins, plus `@gsap/react`
- Fonts installed in the project: **Gabarito** (headings, 600 and 700) and **Figtree** (body, 400, 500 and 600)
- Normal browser scrolling
- No other animation, UI or 3D library

## 5. Design rules

**Colours**

| Name | Value | Name | Value |
|---|---|---|---|
| background | #F5F7FB | accent | #FFC94A |
| surface | #FFFFFF | accent-light | #FFE7AE |
| ink | #14182B | note-pink | #FF8FC0 |
| ink-soft | #3B4160 | note-blue | #49C5EE |
| primary | #2F4BDE | green | #7BDDA4 |
| soft | #DDE4FF | roadmate / dark | #C92F35 / #96232A |
| soft-light | #EEF1FF | milktrack / dark | #2F6B4F / #1F4B37 |
| soft-deep | #BECBFF | on-dark-soft | #C6CDE8 |

**Type**

| Use | Font | Desktop | Mobile | Line height |
|---|---|---|---|---|
| Hero heading | Gabarito 700 | 92px | 48px | 98% |
| Sticky Smash heading | Gabarito 700 | 84px | 46px | 100% |
| Contact heading | Gabarito 700 | 84px | 46px | 100% |
| Section headings | Gabarito 700 | 60px | 38px | 105% |
| Skill card headings | Gabarito 700 | 36px | 36px | 105% |
| Case study titles | Gabarito 600 | 32px | 32px | 112% |
| Sub-headings | Gabarito 600 | 28px | 28px | 120% |
| Large body | Figtree 400 | 20px | 20px | 160% |
| Body | Figtree 400 | 18px | 18px | 160% |
| Buttons | Figtree 600 | 18px | 18px | 160% |
| Small text | Figtree 400 | 16px | 16px | 160% |

**Layout**

- Desktop content is 1192px wide in a 1440px page. On mobile the side margin is 24px.
- Between 390px and 1440px, resize smoothly. Check 768px and 1024px too.
- On screens wider than 1440px, centre the content and let section backgrounds fill the width.
- Every section has a very faint pattern: a 24px line grid with small plus signs. Keep it at 10% opacity and draw it with CSS or one small SVG.

## 6. Sections and exact text

Use this text word for word. Don't rewrite it, add to it or invent numbers.

### Navigation
Harsh | Work, Play, About | button: Let's talk (scrolls to Contact)

### Hero
- Hi, I'm Harsh Vardhan Jangid
- **I design it. / Then I build it.** (two lines)
- I'm a UI/UX and product designer from Jaipur. I turn ideas into clear, easy-to-use interfaces, and use AI tools to bring some of them to life, including a game.
- Buttons: See my work (scrolls to Selected work), Download resume
- Open to full-time roles and freelance projects
- Portrait: a 532x600 area. A primary-blue arch, 532x492 with a fully rounded top, sits at the bottom. `me-cutout.png` stands in front, with the head rising above the arch.
- Two tilted tags on the portrait: yellow "Product Designer" on the left (-4deg) and pink "UI/UX Designer" on the right (5.6deg)

### Selected work
**Selected work** | Two projects, from first questions to final screens.

Two folder cards. Each has a coloured tab, a dark folder back, a slightly tilted white paper holding the image, a yellow paperclip, and a front panel with the text.

1. **RoadMate** (red), tag: Mobile app concept
   - Making a vehicle breakdown less stressful
   - When a vehicle breaks down, drivers don't know who to trust, what it will cost, or when help will arrive. I designed an app that shows verified mechanics, upfront prices and live tracking.
   - Role: Product Designer | button: View case study
   - Link: https://www.behance.net/gallery/259503735/RoadMate-Roadside-Assistance-App-UIUX-Case-Study
2. **Milk Track** (green), tag: Web dashboard, solo project in 4 weeks
   - Replacing the dairy notebook with one simple dashboard
   - Small dairy owners track milk, stock and sales by hand. After interviewing a farm owner, I designed a digital notebook that shows the whole day at a glance.
   - Role: UI/UX Designer | button: View case study
   - Link: https://www.behance.net/gallery/257341033/Smart-Dairy-Management-Dashboard

### More work
**More work**

UI/UX and product design (3 cards):
- **MyClinic**: Appointments and patient records for small clinics, across app, website and dashboard. Link to confirm: https://www.behance.net/gallery/255560825/Patient-Management-App-Dashboard-UIUX-Design
- **Furniture store**: E-commerce website, UI/UX case study. Link: https://www.behance.net/gallery/252263369/Furniture-E-commerce-Website-UXUI-Case-Study
- **Healthy Lifestyle**: Healthy living with the digital world. Link: ask me

Graphic design (4 images, in this order): Black Friday, Grasp logo, Sticky Smash post, Be the Change. Clicking one opens it larger in a simple overlay that closes with the Close button, Escape or a click outside.

### Play (yellow section)
- Vibe coding
- **Sticky Smash**
- A browser puzzle game I made with AI. Pick up a sticky note, work out where it belongs, and stick it there. Solve one puzzle to unlock the next.
- There are 12 levels, from Color Match and Memory Flip to the Ultimate Sticky Challenge.
- Button: Play the game (https://screenshot-spark-replica-2562.lovable.app) | Built with Lovable
- Image: `sticky-smash-screen.svg` in a dark frame, with a pink and a blue note behind it

### About
- **It Started With Creativity. It Grew Into Something More.**
- I started by editing videos in 12th grade. During my BCA I learned to build web pages, and then graphic design showed me how to make them look right.
- But I wanted to know why people use things the way they do. That question led me to UI/UX and product design. Now I'm learning to turn my designs into working websites and apps with AI.

Journey, five steps:
1. The Beginning: Video editing
2. Exploring Tech: Development
3. Creative Evolution: Graphic design
4. Design Direction: UI/UX & product design
5. Beyond Design: Vibe coding

Three tilted skill cards, each with a coloured card behind it:
- **What I do** (yellow): I find out what people need, then design it with them in mind. Chips: User interviews, Personas, User flows, Wireframes, Interface design, Design systems, User-centered design
- **What I design with** (blue): The tools open on my screen while an idea takes shape. `flower-artboard.svg` in the middle, with cursor labels around it: Figma, Illustrator, Photoshop, Notion, Miro, Canva. Keep every label fully visible inside the card.
- **What I build with** (dark): I use AI-powered tools to transform design concepts into functional websites, prototypes and digital products.
  - Row 1: Claude, Lovable, Lovable, ChatGPT, Gemini
  - Row 2: CSS, ChatGPT, Perplexity, Notion, Bolt
  - Row 3: JavaScript, NotebookLM, ElevenLabs, Suno, Base44, Flow AI

### My desk (the most important section, see section 8)
**My desk, please touch** | Drag things around. This is what I'm into when I'm not designing. | button: Tidy the desk

### Contact and footer (dark)
- **Got a role or a project? Let's talk.**
- I'm looking for full-time UI/UX roles and freelance work.
- Button: my email address
- © 2026 Harsh Vardhan Jangid, Jaipur | Behance (https://www.behance.net/mrshareeboy), LinkedIn, Resume

## 7. Animation

**Feel:** like handling paper, stickers and toys on a desk. Quick, soft and slightly bouncy.

**Rules for all animation**
- Animate only position, rotation, scale and opacity.
- Hover: 150 to 250ms. Entrances: 400 to 700ms. Use a small bounce for things that "stick" and a plain ease-out for the rest.
- Each entrance plays once and doesn't repeat when scrolling back up.
- Only one main thing moves at a time. Body text gets a small fade and rise at most.
- Nothing moves forever, and nothing moves while its section is off screen.
- If JavaScript fails or is slow, all content must still be visible.

**Buttons, links and cards**
- Buttons lift 2px on hover and press down on click, like a game button. The arrow in "Let's talk" moves slightly.
- Text links get an underline that draws from left to right.
- Give keyboard focus the same response, plus a clear focus outline.
- On touch screens there is no hover, so show the press effect on tap. Never hide information behind hover.

**Hero (on page load, about 1.2 seconds in total)**
1. The heading appears, one line after the other.
2. The blue arch rises, then my photo pops up from behind its lower edge.
3. The two tags stick on one by one with a small bounce.
4. On desktop, the tags move a few pixels with the mouse. My photo stays still.

**Selected work**
- Folders slide in from below, one after the other.
- On hover, the paper slides up about 14px and straightens, the paperclip tilts and the front panel tips forward a little.
- On mobile, the paper does this once when the folder reaches the middle of the screen.

**More work**
- Cards arrive one after another with a small tilt that settles.
- On hover, the card tilts up to 3 degrees towards the mouse and the image zooms to 1.04.

**Sticky Smash**
- The pink and blue notes behind the screen peel in and stick as the section arrives.
- The game screen lands last. On hover, it tilts slightly and the play icon nudges.

**Journey: unlock the levels**
- As you scroll, the five steps unlock from first to last. Each starts pale, then fills with its own colour as a small tick pops in and fades.
- After that, everything stays unlocked. The text must be readable even before a step unlocks.

**Skill cards**
- The three cards start as one pile and fan out to their places. On mobile, each card tilts into place.
- What I do: chips pop in one by one.
- What I design with: the cursor labels glide to their places, as if people were working on a shared file.
- What I build with: the three rows slide sideways with the scroll, in alternate directions. They stop when scrolling stops.

**Contact**
- The heading rises, then the sticker result (section 9) appears with one short burst of about 20 paper pieces. This happens once per visit and never covers the text.

## 8. My desk: the main interaction

Build this with extra care. It should be the part people remember.

### Desktop (1024px wide or more, and at least 640px tall)
1. When the board reaches the middle of the screen, it stays in place while the visitor scrolls about 1.5 screen heights.
2. During that scroll, the 15 items drop onto the desk in five groups:
   - MacBook, keyboard, mouse
   - iPad, phone, glasses
   - Controller, sticky note, sketchbook, pencil
   - Weekly plan, book
   - Photo print, code tag, Jaipur ticket
3. Reaching a scroll point starts a group. Each item then plays a short drop of about 500ms: it falls from above slightly larger, lands with a tiny squash and settles at its angle. Items in a group land about 80ms apart.
4. Don't tie the drop directly to the scrollbar, and don't lift items again when scrolling back up.
5. All items land by 80% of that scroll, leaving a moment to play before the page moves on.
6. If someone jumps past quickly, every item must be in place when they come back.

If the screen is shorter than the board, scale the whole board down to fit under the navigation. Dragging must stay accurate at any scale.

### Dragging
- Each item can be dragged once it lands. It lifts slightly, comes to the front and tilts a little with the movement.
- On release it settles where it was dropped. It can never leave the board.
- Keyboard: each item can be focused and moved 16px at a time with the arrow keys. Give each a clear name for screen readers.
- **Tidy the desk** glides everything back to its starting place in about 600ms.

### Small surprises on click or tap (not on drag)
- Phone: the pink character jumps once
- MacBook: the screen glows softly
- Pencil: draws a small line that fades
- Sticky note: one corner peels and falls back
- Other items: a small wobble

If an SVG can't be split for its effect, use the wobble. Don't redraw my artwork.

### Tablet and mobile
- Don't hold the board in place. Items drop in as each part of the board scrolls into view.
- The board fills most of a phone screen, so normal swiping must always scroll the page. To pick up an item, press and hold for about 200ms, then drag.
- Show "Hold an item to move it" once near the board and hide it after the first drag.

### Item positions
The board is 1192x760 on desktop and 342x1380 on mobile, in primary blue with a faint 40px grid and rounded corners. Left and top are for the unrotated item. Rotate around its centre, clockwise as in CSS. The files in `design/desk/` are already straight.

| Item | Desktop size | Left, top | Rotate | Mobile size | Left, top | Rotate |
|---|---|---|---|---|---|---|
| controller | 220x150 | 28, 34 | 10 | 158x108 | 6, 24 | 10 |
| sticky-note | 190x180 | 250, 104 | -4 | 137x130 | 188, 26 | -4 |
| macbook | 320x310 | 456, 26 | 0 | 304x295 | 19, 186 | 0 |
| ipad | 218x260 | 806, 34 | 4 | 164x195 | 12, 624 | -3 |
| phone | 126x240 | 1038, 60 | -9 | 91x173 | 222, 622 | -9 |
| sketchbook | 230x190 | 20, 226 | -5 | 166x137 | 10, 916 | -5 |
| pencil | 210x40 | 250, 392 | 32 | 151x29 | 182, 956 | 32 |
| keyboard | 344x132 | 452, 366 | -2 | 248x95 | 12, 508 | -2 |
| mouse | 78x126 | 822, 368 | 8 | 56x91 | 272, 500 | 8 |
| glasses | 224x82 | 930, 372 | -8 | 161x59 | 160, 838 | -6 |
| weekly-plan | 220x206 | 44, 494 | 3 | 158x148 | 12, 1076 | 3 |
| book | 160x216 | 312, 520 | 6 | 115x156 | 202, 1040 | 6 |
| photo-print | 154x196 | 562, 528 | 7 | 111x141 | 208, 1216 | 7 |
| code-tag | 172x62 | 776, 540 | -7 | 124x45 | 14, 846 | -7 |
| jaipur-ticket | 230x110 | 900, 600 | 5 | 166x79 | 14, 1262 | 5 |

## 9. Sticker collection

This is the one new thing that isn't in my Figma design. It ties the page together as a game.

- Six stickers, one each for Work, More work, Play, About, Desk and Contact. A visitor earns one by reaching that section. For Desk, they earn it when the items have landed.
- A small pill in the bottom right shows "2/6". A new sticker flies into it and the pill bounces once. Nothing else interrupts the visitor.
- Clicking the pill opens a small sticker sheet. Uncollected stickers show as dashed outlines, and each one links to its section.
- In Contact, show "You found all 6 stickers." or "You found 4 of 6 stickers." with the real number.
- Draw simple stickers in my colours: folder, picture, sticky note, star, pencil, envelope. No emoji and no known characters.
- Remember progress for the current visit only. On mobile, keep the pill small and never let it cover a button.

## 10. Avoid

- Changing my layout, colours, fonts, text, images or section order
- Loading screens, intro videos or a "click to enter" screen
- Smooth-scroll libraries or anything that changes scroll speed
- Holding any section in place except the desk
- 3D scenes, particles in the background, custom mouse cursors, glowing effects or blur animation
- Sound
- Text that types itself or reveals letter by letter
- Animation that delays reading or hides content
- Made-up testimonials, clients, statistics, awards or experience
- Sending visitors away from the page without warning: outside links open in a new tab

## 11. Quality checks

- **Reduced motion:** when a visitor's device asks for less motion, show everything in its final place with simple fades, don't hold the desk in place, and skip the paper burst. Dragging still works.
- **Accessibility:** real headings, buttons and links, useful image descriptions, full keyboard use, visible focus and readable contrast.
- **Speed:** convert large images to WebP at the sizes needed, load images below the first screen lazily, and set image sizes so nothing jumps. Aim for 90 or more in Lighthouse mobile for Performance and Accessibility.
- **Basics:** page title, description, social share image and favicon in my style.
- **Browsers:** current Chrome, Safari (including iPhone), Edge and Firefox.

## 12. How to work

Work in these steps. After each one, run the site, compare it with my reference images at 1440px and 390px, fix the differences, show me, and **wait for my OK**.

1. **Static page:** the full design with no animation, on desktop and mobile
2. **Small interactions:** buttons, links and hover effects
3. **Scroll animation:** hero, work, play, journey and skill cards
4. **The desk:** drop, drag, tidy and mobile behaviour
5. **Stickers and the contact ending**
6. **Final checks:** everything in section 11, with a short list of what you tested and anything still open

If something in my design and this prompt disagree, follow the reference images for looks and this prompt for behaviour, and tell me. Don't publish the site or create accounts until I ask.

Start now: look at the reference images, tell me in a few lines what you understood, ask the questions from section 3, then begin step 1.
