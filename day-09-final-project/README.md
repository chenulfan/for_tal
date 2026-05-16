# Day 9 — Final Project + Mock Interview + Wix Tips

🎉 Last day! Today is three things:
1. Build a small React app to show in interviews.
2. Do a mock LeetCode interview (timed).
3. Prep behavioral answers for Wix.

**Time:** ~3 hours.

---

## Part 1 — Final mini-project: "Site Builder Lite"

A tiny Wix-themed app: drag-and-drop is overkill for a student project, so we'll do a **mini "page builder"** instead — you pick blocks, customize them, and see a live preview. Classic interview portfolio material.

### What you'll build

Single page with two columns:
- **Left:** a form where you can add "blocks" — Heading, Paragraph, or Image. Each block has its own text/URL.
- **Right:** a live preview that renders all blocks in order. You can delete blocks.

### How to set it up

```powershell
cd Desktop\wix-prep
npm create vite@latest site-builder-lite -- --template react
cd site-builder-lite
npm install
```

Then **copy the contents** of `final-project/App.jsx` (in this folder) into `src/App.jsx`.
And copy the contents of `final-project/App.css` into `src/App.css`.

Run:
```powershell
npm run dev
```

Open http://localhost:5173 — you should see it working.

### What to know about the code (for the interview)

- It uses **`useState`** to hold the array of blocks.
- Each block has a unique **`id`** (used as React's `key`).
- The form is a **controlled component** — input value lives in state.
- Deleting uses **`.filter`** to create a new array; React detects the change.

If asked "what would you improve?":
- Persist to **localStorage** so blocks survive a reload.
- Add **drag-and-drop reordering** (library: `dnd-kit`).
- Add **edit-in-place** for existing blocks.
- Split into smaller components (`<BlockForm />`, `<BlockPreview />`).
- Add **TypeScript**.

---

## Part 2 — Mock LeetCode interview (90 minutes)

Simulate a real Wix technical interview:

1. **Set a timer for 45 minutes.**
2. Open `mock-problems/01-group-anagrams.js` — read it. Do NOT look at the solution.
3. **Speak out loud** as if explaining to an interviewer:
   - Restate the problem in your own words.
   - Walk through a small example by hand.
   - Propose a brute-force first.
   - Improve it. Say complexity.
   - Code it up.
   - Test with the examples + edge cases.
4. When the timer ends, check your work against `mock-solutions/01-group-anagrams.js`.

Repeat with `02-min-add-to-make-valid.js` (a counter-based string parsing problem).

**Self-grading:**
- Did you talk through your reasoning?
- Did you state the brute-force first?
- Did you state the complexity?
- Did you test edge cases (empty input, single element, all duplicates)?

If you answered "no" to any → that's the #1 thing to improve before the real interview.

---

## Part 3 — Wix-specific interview prep

### Questions you WILL be asked

| Question | What to prepare |
|---|---|
| "Tell me about yourself" | 60–90 sec story: who you are, current studies, a project, why software, why Wix |
| "Why Wix?" | 2–3 specific reasons. Mention something real about Wix (their tech stack, the product, the Israeli tech scene). Don't say "good salary" or "I want to learn". |
| "Tell me about a project you built" | One project, deeply. Architecture, biggest challenge, what you'd do differently. STAR format. |
| "Tell me about a time you faced a difficult bug / disagreement / failure" | Behavioral. STAR. Be honest, end with what you learned. |
| "What are your strengths / weaknesses?" | One real weakness + how you're working on it. Not "I work too hard". |
| "Do you have any questions for us?" | ALWAYS YES. (See below.) |

### STAR method (use for ALL behavioral)

- **S**ituation — set the scene briefly
- **T**ask — what was your specific goal
- **A**ction — what YOU did (not "we")
- **R**esult — outcome + what you learned

### Questions YOU should ask them

Prepare 3–5. Examples:
- "What does the first month look like for someone in this role?"
- "What's the team I'd join working on right now?"
- "What's the tech stack? React, anything else?"
- "What does success in this role look like after 6 months?"
- "What's the most surprising thing you learned working at Wix?"
- "Is there mentorship / pair programming for new joiners?"

> NEVER ask about salary, vacation, or remote policy in the first interview. Save for HR.

### Wix-specific stuff to know

- **Wix's main product:** a no-code/low-code website builder. Founded in Israel in 2006.
- **Tech stack (publicly known):** JavaScript everywhere, lots of React, Node.js services, also Java/Scala on the backend. They use their own JS framework internally too.
- **Engineering culture:** Wix is known for being engineering-heavy with internal open-source culture.
- **For students:** they often hire from interview events; expect 1–2 LeetCode-easy / -medium problems. Be solid on arrays, strings, hash maps, recursion.

### The 24 hours before your interview

- Reread your CV. Make sure you can talk about every line.
- Skim the README of each day's folder (especially LeetCode patterns).
- **Sleep.** Better to sleep than cram.
- Day of: drink water, eat something. Smile (it shows in your voice on video calls).

---

## Part 4 — Final checklist

Mark these off as you complete them today:

- [ ] Site-builder app runs and you understand every line of it.
- [ ] You finished both mock problems within the 45-minute time limit.
- [ ] You can answer "Why Wix?" in 30 seconds without hesitating.
- [ ] You have one project ready to deeply discuss (probably this one!).
- [ ] You have 5 questions prepared to ask the interviewer.

---

## You're ready, Tal. 💪

You went from "I know C/C#/Python" to "I solved 12 LeetCode problems, built a React app, and can talk about JS/HTML/CSS confidently" in 10 days.

**The day of the interview, the only thing that matters: think out loud and stay calm.** You know more than you think.

Go get that offer.

— Chen
