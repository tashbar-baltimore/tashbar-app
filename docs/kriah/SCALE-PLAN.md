# Kriah for tens of thousands of boys: the plan

**What the HoS asked (2026-12-15):** "I want this built in a way that can help tens of thousands of kids." His choices the same day: **its own site, Tashbar first**; **Ashkenazi reading first**; **the first pilot is parents at home**.

## Stage 1. Parents' pilot at Tashbar (now; 6–8 weeks)
- **What they use:** the page as it is today (`docs/kriah/index.html`, published as a private claude.ai page; the HoS shares its link from the page's Share button).
- **Who:** 8–15 families, chosen by the HoS. A mix: boys who struggle, boys who read well, Grades 1–6.
- **How:** a 10-minute checkup, then 10 minutes a day. Once a week the parent taps **Send to his rebbe** and emails the summary, answering "Does this match what you see?"
- **What we learn (from the weekly summaries; nothing is collected automatically):**
  1. Does the gap map match what the parent and rebbe see? (Target: yes for at least 8 of 10 boys.)
  2. Does he improve? Steps turning green, letters and nekudos solid, one-minute race going up week over week.
  3. Do families keep it up? Sessions per week.
  4. What confuses parents (buttons, words, the "he should say" sounds).
- **Before it starts:** a rebbe checks the siddur lines, translations, Kometz Katan words and a sample of the made-up practice words (one sitting, about an hour).

## Stage 2. Its own site (after the pilot shows it works)
Built so one school or a thousand schools use the same thing, with almost no running cost.
- **A separate project,** not inside the Tashbar learning app: its own Firebase project, its own website, its own name. Code in its own folder (or repository) so it can grow without touching the school app.
- **Saved on a server,** so a boy's progress follows him to any device, and his rebbe sees it without emails.
- **Three views from one engine:** the boy's practice (with the adult tapping); the **parent** view (today's practice, gap map, "tonight"); the **rebbe/class** view (every boy's map, and "these 6 boys share the ב/כ problem", printable).
- **Schools sign up** and get their own space; the school's office adds classes. A family can also use it alone.
- **Privacy:** a first name or a code, never last names or other details; each school sees only its own boys; parents agree through the school. No ads, nothing sold.
- **Recordings:** every letter, nekudah, beat and word in a clear voice, so a boy can also practice "hear it and tap it" on his own. The reading-aloud part still needs an adult.
- **Readings:** Ashkenazi first (as now); Chassidish and Sephardi added as settings, each checked by its own rebbe.
- **Cost:** hosting and the server stay small even at tens of thousands of boys. The real costs are the expert review, the recordings and helping schools start.

## Stage 3. Opening it to other schools
- A 5-minute video for rebbeim and one for parents.
- A short "results" page from the pilot (only the numbers, no names).
- Free for schools; the school decides who uses it.

## Questions only the HoS can answer
- HOS QUESTION: Which families for the pilot, and who sends them the link and the 3-line instructions?
- HOS QUESTION: Which rebbe checks the words before the pilot?
- HOS QUESTION: A name for the program and its site (for Stage 2). Creating its Firebase project is a few clicks in Google Cloud that only you can do; when you are ready, I will write the exact steps.
