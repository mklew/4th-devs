# Agent Harness Architectures — slides

A presented slide deck on **agent harness architectures**: the runtime scaffolding
that turns a language model into an agent — the agentic loop, tools & MCP, context
& memory, provider abstraction, safety & control, and observability.

Built with [Bolt Slides](https://github.com/stackblitz/bolt-slides) — a responsive
React + Vite presentation engine. Each child of `<Deck>` in `src/App.tsx` is one
slide; the deck content is grounded in the agent examples in this repository
(`01_05_agent`, `01_05_confirmation`, `02_05_sandbox`, `03_01_observability`,
`05_01_agent_graph`).

## Run

```bash
cd agent-harness-slides
npm install
npm run dev      # open the deck at http://localhost:5173
```

- **Arrow keys / space** — advance slides and step through click-builds
- **S** — sidebar · **G** — grid view · **P** — presenter (speaker notes) · **A** — annotate · **H** — hide UI

```bash
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Editing

- `src/App.tsx` — the deck (slides, copy, custom visuals)
- `src/styles/tokens.css` — theme (edit the `:root` block only)
- `index.html` — tab title + favicon

The engine and component library under `src/deck/` and `src/components/` are the
unmodified Bolt Slides framework.
