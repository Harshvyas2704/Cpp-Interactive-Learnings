Build me an interactive C++ learning website from the file CPP-Learning-Plan.md in this folder. I'll deploy it on Vercel and use it daily for my own learning.

## Context

- I'm a JavaScript / React Native developer learning C++17 for DSA and systems programming (backend and AI).
- CPP-Learning-Plan.md is the single source of content: 4 phases, 21 topics. Each topic has: "In simple terms", JS vs C++ code pairs, "What's different", "Common mistakes", 3 exercises (hint + solution in <details>), a 4-question quiz (answer in <details>), and a "Learn it with Claude" prompt.
- Don't rewrite or shorten my content. Move it into the app as it is.

## Stack

- Vite + React + TypeScript + Tailwind CSS, with React Router (changed from Next.js at my request).
- Static single-page app: the .md is parsed at build time by a Vite plugin and baked into the bundle. No database, no backend, no login.
- Syntax highlighting with Shiki at build time (cpp, js, bash, cmake, text).
- Progress is stored in localStorage, wrapped in try/catch so the app still works without it.

## Content pipeline

1. Write a build-time parser (scripts/parse-plan.ts) that reads CPP-Learning-Plan.md and outputs typed data: Phase[], Topic[] with id, slug, phase, title, hours, simple, pairs[{label, js, cpp}], diff[], mistakes[], exercises[{question, givenCode?, hint, solutionCode?, solutionText?}], quiz[{question, options[], answerIndex, explanation}], tutorPrompt.
2. Validate with zod. Fail the build with a clear error if any topic is missing a section, or if a quiz answer doesn't match an option.
3. Also parse the "How to learn this with AI" rules and the 6 prompt templates.
4. If I edit the .md and rebuild, the site updates. The .md stays the source of truth.

## Pages

- `/`: a hero with progress (X / 21 topics done, a progress bar, a "Continue: <next topic>" button), the 4 phases with per-phase progress and hours, and the AI learning rules with the copyable prompt templates.
- `/topics/[slug]`: one topic per page with:
  - A sidebar listing all topics grouped by phase, with done checkmarks. On mobile it becomes a horizontal scroll row.
  - JS and C++ code side by side (stacked on mobile), each with a Copy button.
  - Exercises: "Show hint", "Show solution" and "I solved it" toggles. Solved state is saved.
  - Quiz: click an option to see right or wrong plus the explanation, a score at the end, and a "Retry" button. Save the best score per topic.
  - "Learn it with Claude" prompt with a Copy button.
  - A "Mark topic done" toggle, and Previous/Next topic links.
- `/progress`: a table of every topic with done status, solved exercises (x/3) and best quiz score, plus "Export progress" (copy JSON) and "Import progress" (paste JSON). I use two laptops, and this is how I move progress between them.

## Extras (do these after the core works)

- An "Open in Compiler Explorer" button on every C++ block. It opens godbolt.org with the code pre-filled, using the C++ compiler set to -std=c++17 -O2, so I can run code from any device. Skip it for non-C++ blocks and for CMake/project blocks.
- Keyboard shortcuts: j/k for next/previous topic, d to mark done.
- A "Today" card on the home page: which topic is next and which exercises in it are unsolved.

## Design

- Clean and readable for long study sessions. Light and dark mode that follow the system setting.
- Body text 16 to 17px, line length under about 75 characters. Body font Lexend (self-hosted from src/assets/fonts), code font JetBrains Mono.
- One accent color. No emoji icons. A soft neon gradient glow (cyan, violet, pink) on the page background and progress bars only; reading surfaces stay calm.
- Works well at 375px wide, with no sideways scrolling on the page (code blocks scroll on their own).
- Accessible: buttons at least 44px tall, visible focus states, quiz options usable by keyboard.

## Quality

- Strict TypeScript, ESLint clean, no `any`.
- Small focused components: CodePair, CodeBlock, Exercise, Quiz, ProgressProvider, TopicNav.
- Write a few tests (Vitest) for the parser and the progress storage.
- `npm run build` must pass with zero errors before you say anything is done.

## Deployment

- Make it Vercel-ready with zero config.
- Add a README with: how to run locally, how to edit content (edit the .md, rebuild), and deploy steps (push to GitHub, import the repo in Vercel).
- Add a .gitignore. Commit in small, sensible steps with clear messages.

## How to work with me

- First, read the .md and show me your plan: folder structure, data types, and the list of components. Wait for my OK before writing code.
- Then build in this order: parser + types, then the topic page, then the home page, then progress, then extras. Stop after each step, tell me how to check it in the browser, and wait for me.
- I'm learning, so explain any non-obvious decision in one or two lines (for example why something is a server or a client component). Keep explanations short.
