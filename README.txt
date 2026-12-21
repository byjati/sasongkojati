MINIMALIST ONE-PAGE PORTFOLIO (ENGLISH v4) — BY JATI
====================================================

All files inside this ZIP sit directly at the ROOT (no wrapper folder),
ready to upload straight to GitHub & Vercel without a 404 error.

Files:
- index.html   : One-page HTML structure (Hero, Selected Work, Profile, Personal Skills, Contact)
- style.css    : Swiss Helvetica typography system, light/dark themes, layout variables
- script.js    : All editable content (Part 1) + autoplay slider, workflow, skills & lightbox logic (Part 2)
- assets/      : Place your photos (.jpg/.webp/.png) and local videos (.mp4) here

What's Updated in v4:
- Profile / About section order rearranged to:
  1. Experience (top)
  2. Services
  3. Workflow & Software
- Removed the "Copy Brief Template" button and related template/toast code from Contact.

Previous Features Retained from v3:
1. Automatic 3-Slide Hero Showcase (script.js -> HERO_SLIDES):
   - Auto-plays continuously every 4 seconds (SITE.heroSlideDuration: 4000).
   - Live Auto/Paused status dot, progress bars, Prev/Next, Pause/Play, swipe & keyboard support.
   - Replace image: "" with "assets/hero-01.jpg", "assets/hero-02.jpg", "assets/hero-03.jpg".

2. Clean Workflow & Software (script.js -> WORKFLOW_GROUPS):
   - Structured by stage: Photography & Tethering, Video & Color Grading, Design & Layout, Workstation.

3. Helvetica Typography System (style.css -> --font-helvetica):
   - Uses "Helvetica Neue", Helvetica, "Inter", Arial, sans-serif with distinct weights,
     tracking, leading, and tabular numerals across all typography roles.

4. Personal Skills Section (#skills, script.js -> PERSONAL_SKILLS):
   - Symmetrical 7-item Swiss index covering Good Communication, New Trends,
     Documentary Photo & Video, Editing & Color Grading Photo & Video,
     Work with Team, Problem-Solving, and Time Management.

5. Profile Portrait Photo (script.js -> SITE.portrait):
   - Put a 4:5 photo in assets/ and set: portrait: "assets/profile.jpg"

Vercel Deployment:
- Upload index.html, style.css, script.js, and assets/ directly to the root of your repo.
- Framework Preset: Other | Build Command & Output Directory: leave blank.
