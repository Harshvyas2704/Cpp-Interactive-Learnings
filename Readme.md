# C++ for JS Developers

An interactive study site for [CPP-Learning-Plan.md](CPP-Learning-Plan.md): 4 phases, 21 topics, JS vs C++ code side by side, exercises, quizzes and Claude prompts. Progress is saved in your browser.

Built with Vite, React, TypeScript and Tailwind CSS. There is no backend: the markdown is parsed and highlighted at build time.

## Run locally

Needs Node 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run build` | Type-checks, parses the plan, builds `dist/` |
| `npm run preview` | Serves the built `dist/` locally |
| `npm test` | Runs the Vitest tests (parser, progress storage, page rendering) |
| `npm run lint` | ESLint |

## Edit the content

`CPP-Learning-Plan.md` is the only source of content. To change anything on the site:

1. Edit `CPP-Learning-Plan.md`.
2. With `npm run dev` running, the page reloads on save. Otherwise run `npm run build`.

The build checks the file's structure and stops with the file and line number if something is off, for example:

```
CPP-Learning-Plan.md:103: topic "01. How C++ runs" is missing the "### Common mistakes" section
```

Rules the parser relies on:

- Phases are `# Phase: Name (Weeks X to Y)` and must match a row in the Roadmap table.
- Topics are `## NN. Title`, followed by `_About N hours_`.
- Each topic has these `###` sections: In simple terms, JavaScript vs C++, What's different, Common mistakes, Exercises, Quiz, Learn it with Claude.
- Code pairs are a ` ```js ` block followed by a ` ```cpp ` block, optionally with a `**Label**` line above.
- Exercises start with `**Exercise N.**` and need `<details><summary>Hint</summary>` and `<details><summary>Solution</summary>`.
- Quiz answers start with the bold letter, then repeat the option text, then the explanation: `**b)** Option text. Explanation.`

Progress is stored per topic slug (made from the title), so renaming a topic resets its progress.

## Move progress between laptops

Open **Progress**, click **Copy progress JSON**, and paste it into **Import progress** on the other laptop. **Merge** keeps everything from both; **Replace** overwrites.

## Keyboard shortcuts (topic pages)

`j` next topic, `k` previous topic, `d` mark done / not done.

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel, click **Add New → Project** and import the repo.
3. Keep the detected settings (Framework: Vite, build `npm run build`, output `dist`) and click **Deploy**.

`vercel.json` sends every path to `index.html`, so reloading a page like `/topics/pointers` works. Every push to `main` redeploys.

## Project layout

```
CPP-Learning-Plan.md            the content (source of truth)
scripts/parse-plan.ts           markdown -> typed data, validated with zod
scripts/render-plan.ts          markdown -> HTML, code -> Shiki highlighting
scripts/vite-plugin-cpp-plan.ts exposes the result as `virtual:cpp-plan`
src/lib/                        types, progress storage, Compiler Explorer links
src/components/                 CodeBlock, CodePair, Exercise, Quiz, TopicNav, ...
src/pages/                      Home, Topic, Progress
tests/                          Vitest tests
```
