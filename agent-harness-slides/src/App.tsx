import type { CSSProperties } from 'react';
import Deck from './deck/Deck';
import Slide from './deck/Slide';
import Build from './deck/Build';
import Reveal from './deck/Reveal';
import Cover from './components/Cover';
import Contrast from './components/Contrast';
import Agenda from './components/Agenda';
import Section from './components/Section';
import Steps from './components/Steps';
import Split from './components/Split';
import CodeWindow from './components/CodeWindow';
import Bento from './components/Bento';
import SpotlightCard from './components/SpotlightCard';

/* ══════════════════════════════════════════════════════════════════════
   Agent Harness Architectures — a teaching deck for AI_devs 4: Builders.
   The runtime scaffolding that turns a language model into an agent:
   the loop, the tools, the memory, the guardrails. Each child of <Deck>
   is one slide. Speaker notes (press P) live in notes="…".
   ══════════════════════════════════════════════════════════════════════ */

const card: CSSProperties = {
  padding: '20px 22px',
  borderRadius: 'var(--radius-sm)',
  background: 'var(--surface)',
  border: '1px solid var(--hair)',
};

const codePanel = (extra = 0.16): CSSProperties => ({
  position: 'absolute',
  inset: 0,
  background: `radial-gradient(120% 100% at 72% 20%, color-mix(in srgb, var(--primary) ${
    extra * 100
  }%, transparent), transparent 60%), var(--surface-2)`,
});

/* ── A state-machine node (mono pill) ─────────────────────────────── */
function StateNode({ label, accent }: { label: string; accent?: boolean }) {
  return (
    <div
      style={{
        padding: '13px 24px',
        borderRadius: 999,
        fontFamily: 'var(--font-mono)',
        fontSize: 'clamp(13px, 1.5vw, 16px)',
        fontWeight: 600,
        letterSpacing: '0.01em',
        border: '1px solid ' + (accent ? 'transparent' : 'var(--hair)'),
        background: accent ? 'var(--accent)' : 'var(--surface)',
        color: accent ? 'var(--accent-ink)' : 'var(--fg)',
        boxShadow: accent ? 'var(--glow)' : 'none',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </div>
  );
}

const Arrow = () => (
  <span
    aria-hidden
    style={{ color: 'var(--fg-faint)', fontSize: 22, lineHeight: 1 }}
  >
    →
  </span>
);

/* ── A horizontal context-window bar ──────────────────────────────── */
function ContextBar() {
  const segs: { label: string; grow: number; fill: string }[] = [
    { label: 'System', grow: 9, fill: 'var(--surface-2)' },
    { label: 'Tools', grow: 11, fill: 'var(--surface-2)' },
    { label: 'Summary', grow: 15, fill: 'var(--accent)' },
    { label: 'Recent turns', grow: 44, fill: 'rgba(255,255,255,0.16)' },
    { label: 'Headroom', grow: 21, fill: 'transparent' },
  ];
  return (
    <div style={{ position: 'relative', width: '100%', padding: 4 }}>
      <div
        className="foot"
        style={{ marginBottom: 12, fontFamily: 'var(--font-mono)' }}
      >
        128k token window
      </div>
      <div
        style={{
          display: 'flex',
          gap: 4,
          height: 64,
          borderRadius: 10,
          overflow: 'hidden',
          border: '1px solid var(--hair)',
          background: 'rgba(0,0,0,0.25)',
          padding: 4,
        }}
      >
        {segs.map((s) => (
          <div
            key={s.label}
            style={{
              flexGrow: s.grow,
              flexBasis: 0,
              minWidth: 0,
              borderRadius: 7,
              background: s.fill,
              border:
                s.fill === 'transparent' ? '1px dashed var(--hair)' : 'none',
            }}
          />
        ))}
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px 18px',
          marginTop: 14,
        }}
      >
        {segs.map((s) => (
          <div
            key={s.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 13,
              color: 'var(--fg-muted)',
            }}
          >
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: 3,
                background: s.fill === 'transparent' ? 'var(--hair)' : s.fill,
              }}
            />
            {s.label}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── A nested trace tree (spans + durations) ──────────────────────── */
function TraceTree() {
  const rows: { depth: number; glyph: string; label: string; dur?: string }[] =
    [
      { depth: 0, glyph: '▸', label: 'chat-request', dur: '1.84s' },
      { depth: 1, glyph: '▸', label: 'agent: alice', dur: '1.79s' },
      { depth: 2, glyph: '•', label: 'generation #1', dur: '420ms' },
      { depth: 2, glyph: '•', label: 'tool: web_search', dur: '680ms' },
      { depth: 2, glyph: '•', label: 'generation #2', dur: '510ms' },
      { depth: 2, glyph: '✓', label: 'completed' },
    ];
  return (
    <div style={{ position: 'relative', width: '100%', padding: 6 }}>
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'clamp(12px, 1.5vw, 15px)',
          lineHeight: 2.1,
        }}
      >
        {rows.map((r, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingLeft: r.depth * 22,
              color:
                r.glyph === '✓'
                  ? 'var(--primary)'
                  : r.depth === 0
                    ? 'var(--fg)'
                    : 'var(--fg-muted)',
            }}
          >
            <span>
              <span style={{ color: 'var(--fg-faint)', marginRight: 10 }}>
                {r.glyph}
              </span>
              {r.label}
            </span>
            {r.dur && (
              <span
                style={{
                  color: 'var(--fg-faint)',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {r.dur}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Deck>
      {/* ── Cover ─────────────────────────────────────────────────── */}
      <Cover
        nav="Cover"
        notes="Set the frame: this is about everything AROUND the model. The model is a component; the harness is the system."
        kicker="AI_devs 4 · Builders"
        title={
          <>
            Agent harness <span className="accent-text">architectures</span>
          </>
        }
        subtitle="The runtime that turns a language model into an agent — the loop, the tools, the memory, the guardrails."
        foot="A field guide to what wraps the model"
      />

      {/* ── Thesis ────────────────────────────────────────────────── */}
      <Slide
        center
        nav="Thesis"
        notes="Hold a beat before the reveal. The whole lesson hangs on this line."
      >
        <h2
          className="headline"
          style={{ fontSize: 'clamp(32px,5.4vw,66px)', marginInline: 'auto' }}
        >
          A model predicts tokens.
          <br />A harness makes it <span className="accent-text">act.</span>
        </h2>
        <Build at={1}>
          <p className="subhead" style={{ marginTop: 22, marginInline: 'auto' }}>
            Same weights, wildly different agents. The intelligence is rented —
            the architecture is yours to build.
          </p>
        </Build>
      </Slide>

      {/* ── Why a harness (Contrast) ──────────────────────────────── */}
      <Contrast
        nav="Why a harness"
        notes="Let the left panel sting. A bare model is a text function — impressive, but inert."
        kicker="Why a harness"
        title="Wrap the model, or waste it."
        left={{
          label: 'Raw model call',
          title: 'One shot, then amnesia',
          points: [
            'Answers once — no follow-through',
            'Can describe an action, never take one',
            'Forgets everything between calls',
            'No tool, provider, or safety boundary',
          ],
        }}
        right={{
          label: 'Harnessed agent',
          title: 'A loop that gets things done',
          points: [
            'Runs until the task is actually done',
            'Calls real tools and reads the results',
            'Carries memory across turns and sessions',
            'Governed by policy, portable across models',
          ],
        }}
      />

      {/* ── Agenda ────────────────────────────────────────────────── */}
      <Agenda
        nav="Agenda"
        notes="Thirty seconds. Orient the room, then move — this is the shape of the whole deck."
        kicker="The map"
        title="What a harness has to provide."
        items={[
          'The agentic loop',
          'Tools & the Model Context Protocol',
          'Context & memory',
          'Provider abstraction',
          { title: 'Safety & control', hint: 'the hard part' },
          'Patterns & observability',
        ]}
      />

      {/* ── Part one ──────────────────────────────────────────────── */}
      <Section
        nav="Part one"
        notes="New chapter. The loop is the heart — everything else plugs into it."
        n={1}
        kicker="Part one"
        title={
          <>
            The <span className="accent-text">agentic loop.</span>
          </>
        }
      />

      {/* ── The loop (Steps) ──────────────────────────────────────── */}
      <Steps
        nav="The loop"
        notes="Walk left to right. The insight: step four feeds back into step one. It's a cycle, not a pipeline."
        kicker="The engine"
        title="One loop, repeated until done."
        items={[
          {
            title: 'Assemble',
            body: 'Gather instructions, history, and tool schemas into the context.',
          },
          {
            title: 'Decide',
            body: 'The model returns text — or one or more tool calls.',
          },
          {
            title: 'Act',
            body: 'The harness executes each call and captures the result.',
          },
          {
            title: 'Observe',
            body: 'Results are appended to history; loop again — or stop.',
          },
        ]}
      />

      {/* ── The loop in code (Split) ──────────────────────────────── */}
      <Split
        nav="In code"
        notes="Read the while line out loud. Everything else in the deck hangs off this. The turn counter is the only thing between you and an infinite loop."
        kicker="The core, in ~20 lines"
        title={
          <>
            The loop is{' '}
            <span className="accent-text">simpler than it looks.</span>
          </>
        }
        body="Tools, memory, providers, safety — every subsystem hangs off this while loop. A turn counter is what keeps it from running forever."
        media={
          <>
            <div style={codePanel(0.18)} />
            <div style={{ position: 'relative', padding: 32, width: '100%' }}>
              <CodeWindow
                title="runner.ts"
                highlight={[2, 12]}
                code={`async function run(agent, ctx) {
  while (agent.turnCount < ctx.maxTurns) {
    const res = await provider.respond({
      instructions: agent.instructions,
      input: toProviderInput(agent.items),
      tools: agent.tools,
    })
    agent.items.push(...res.output)

    const calls = res.output.filter(isFunctionCall)
    if (calls.length === 0) return complete(agent, res)

    for (const call of calls) {
      const out = await tools.execute(call, ctx)
      agent.items.push(functionResult(call, out))
    }
    agent.turnCount++
  }
  return stop(agent, 'max_turns')
}`}
              />
            </div>
          </>
        }
      />

      {/* ── State machine ─────────────────────────────────────────── */}
      <Slide
        center
        nav="State machine"
        notes="Most demos assume synchronous tools. Real harnesses can't. Explain waiting: the agent parks and a delivered result resumes the exact turn."
      >
        <Reveal>
          <div className="kicker" style={{ marginBottom: 14 }}>
            Not always synchronous
          </div>
          <h2
            className="headline"
            style={{
              fontSize: 'clamp(30px,4.4vw,54px)',
              marginInline: 'auto',
              marginBottom: 'clamp(26px,5vh,44px)',
            }}
          >
            Run. Wait. Resume.
          </h2>
        </Reveal>
        <Build at={1}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 14,
              justifyContent: 'center',
              alignItems: 'center',
              marginInline: 'auto',
            }}
          >
            <StateNode label="pending" />
            <Arrow />
            <StateNode label="running" accent />
            <Arrow />
            <StateNode label="completed" />
          </div>
        </Build>
        <Build at={2}>
          <div
            className="cols"
            style={{
              maxWidth: 760,
              marginInline: 'auto',
              marginTop: 'clamp(26px,5vh,42px)',
            }}
          >
            <div style={{ ...card, textAlign: 'left' }}>
              <div className="kicker accent-text" style={{ marginBottom: 8 }}>
                waiting
              </div>
              <p style={{ margin: 0, color: 'var(--fg-muted)', fontSize: 15 }}>
                Parks on a human approval, an async job, or a sub-agent. A
                delivered result resumes the exact turn.
              </p>
            </div>
            <div style={{ ...card, textAlign: 'left' }}>
              <div className="kicker" style={{ marginBottom: 8 }}>
                failed · cancelled
              </div>
              <p style={{ margin: 0, color: 'var(--fg-muted)', fontSize: 15 }}>
                An error or an abort signal stops the run cleanly — state is
                persisted either way, so nothing is lost.
              </p>
            </div>
          </div>
        </Build>
      </Slide>

      {/* ── Part two ──────────────────────────────────────────────── */}
      <Section
        nav="Part two"
        notes="Breathe. Now we open the box and name the parts."
        n={2}
        kicker="Part two"
        title={
          <>
            Anatomy of a <span className="accent-text">harness.</span>
          </>
        }
      />

      {/* ── Subsystems (Bento) ────────────────────────────────────── */}
      <Bento
        nav="Subsystems"
        notes="Don't read every tile. The point: the loop is small, but it plugs into six real subsystems. Observability sits under all of them."
        kicker="Six subsystems"
        title="What the loop plugs into."
        tiles={[
          {
            k: '01',
            title: 'The loop',
            body: 'Runs turns to completion; a counter bounds it.',
            c: 5,
            r: 2,
            variant: 'glow',
          },
          {
            k: '02',
            title: 'Tools & MCP',
            body: 'Typed functions — local or mounted from MCP servers.',
            c: 4,
          },
          {
            k: '03',
            title: 'Context & memory',
            body: 'Sessions, typed items, pruning, summaries.',
            c: 3,
            variant: 'accent',
          },
          {
            k: '04',
            title: 'Providers',
            body: 'Adapters normalize every model to one shape.',
            c: 4,
          },
          {
            k: '05',
            title: 'Policy & safety',
            body: 'Confirmations, whitelists, sandboxes, limits.',
            c: 3,
          },
          {
            k: '06',
            title: 'Observability',
            body: 'Traces, spans, and evals under everything else — you ship what you can measure.',
            c: 12,
          },
        ]}
      />

      {/* ── Tools & MCP (Split) ───────────────────────────────────── */}
      <Split
        nav="Tools & MCP"
        notes="A tool is just a typed function. MCP is the USB-C: mount whole toolsets from external servers without hard-coding them. Note the server__tool namespacing."
        kicker="Tools & MCP"
        title={
          <>
            Tools are how the model{' '}
            <span className="accent-text">touches the world.</span>
          </>
        }
        body="A tool is a typed function with a JSON schema. The Model Context Protocol mounts whole toolsets from external servers — over stdio or HTTP — so they arrive namespaced as server__tool, no hard-coding required."
        media={
          <>
            <div style={codePanel(0.16)} />
            <div style={{ position: 'relative', padding: 32, width: '100%' }}>
              <CodeWindow
                title=".mcp.json"
                highlight={[4, 9]}
                code={`{
  "mcpServers": {
    "files": {
      "transport": "stdio",
      "command": "npx",
      "args": ["tsx", "./mcp/files/index.ts"]
    },
    "github": {
      "transport": "http",
      "url": "https://mcp.example.com/mcp"
    }
  }
}`}
              />
            </div>
          </>
        }
      />

      {/* ── Context & memory (Split, flipped) ─────────────────────── */}
      <Split
        nav="Context & memory"
        flip
        notes="Every turn re-sends the whole conversation. The window is finite; the history isn't. Point at the Summary segment — that's pruned history, folded down."
        kicker="Context & memory"
        title={
          <>
            The window is small.
            <br />
            The <span className="accent-text">history isn't.</span>
          </>
        }
        body="Each turn re-sends the conversation as typed items — messages, tool calls, results. Sessions persist it across requests. When it outgrows the window, old turns are pruned and folded into a summary."
        media={
          <>
            <div style={codePanel(0.14)} />
            <div style={{ position: 'relative', padding: 34, width: '100%' }}>
              <div style={{ ...card, padding: 24 }}>
                <ContextBar />
              </div>
            </div>
          </>
        }
      />

      {/* ── Provider abstraction (Split) ──────────────────────────── */}
      <Split
        nav="Providers"
        notes="The loop never imports a vendor SDK. It talks to one Provider interface; adapters translate. Swapping models is a string, not a rewrite."
        kicker="Provider abstraction"
        title={
          <>
            One loop. <span className="accent-text">Any model.</span>
          </>
        }
        body="The loop never imports a vendor SDK. It speaks to a single Provider interface, and thin adapters translate to OpenAI, Gemini, or anyone else. Swapping models is a string — provider:model — not a rewrite."
        media={
          <>
            <div style={codePanel(0.16)} />
            <div style={{ position: 'relative', padding: 32, width: '100%' }}>
              <CodeWindow
                title="providers/registry.ts"
                highlight={[8, 9]}
                code={`interface Provider {
  respond(req: Request): Promise<Response>
  stream(req: Request): AsyncIterable<Event>
}

// adapters normalize each vendor to the
// shape above — the loop never sees a SDK
register('openai', new OpenAIAdapter())
register('gemini', new GeminiAdapter())

const provider = resolve('openai:gpt-4.1')`}
              />
            </div>
          </>
        }
      />

      {/* ── Safety & control (Contrast) ───────────────────────────── */}
      <Contrast
        nav="Safety & control"
        notes="This is the hard part and the part demos skip. Autonomy without limits is a liability. Every control on the right is one line the loop enforces."
        kicker="The hard part"
        title="Autonomy needs a leash."
        left={{
          label: 'Ungoverned',
          title: 'An agent with no brakes',
          points: [
            'Sends the email before you see it',
            'Runs whatever code it writes',
            'Loops until the budget is gone',
            'Delegates to sub-agents without limit',
          ],
        }}
        right={{
          label: 'Governed',
          title: 'Autonomy you can trust',
          points: [
            'Confirms side effects; whitelists recipients',
            'Executes tool code in a sandbox',
            'Bounded by max turns and a token budget',
            'Sub-agents capped at a safe depth',
          ],
        }}
      />

      {/* ── Patterns (SpotlightCards) ─────────────────────────────── */}
      <Slide
        nav="Patterns"
        notes="Same loop, four shapes. Start simple — a single loop is enough for most tasks. Reach for the others only when the task demands it."
      >
        <Reveal>
          <div
            className="kicker"
            style={{ marginBottom: 12, textAlign: 'center' }}
          >
            It composes
          </div>
          <h2
            className="headline"
            style={{
              textAlign: 'center',
              marginInline: 'auto',
              marginBottom: 'clamp(24px,4.5vh,40px)',
            }}
          >
            Four shapes of the same idea.
          </h2>
        </Reveal>
        <Reveal>
          <div className="cols">
            {[
              {
                k: '01',
                t: 'Single loop',
                d: 'One agent, one tool belt. The default — and enough for most tasks.',
              },
              {
                k: '02',
                t: 'Sub-agents',
                d: 'A parent delegates a scoped task to a child, then reads its result. Depth-bounded.',
              },
              {
                k: '03',
                t: 'Agent graph',
                d: 'A scheduler routes work between specialized actors sharing artifacts.',
              },
              {
                k: '04',
                t: 'Sandboxed',
                d: 'Untrusted tool calls run in an isolated runtime — QuickJS, a container, a VM.',
              },
            ].map((p) => (
              <SpotlightCard key={p.k}>
                <div className="kicker accent-text" style={{ marginBottom: 12 }}>
                  {p.k}
                </div>
                <h3
                  style={{
                    fontSize: 'clamp(19px,2.1vw,25px)',
                    fontWeight: 600,
                    margin: '0 0 8px',
                  }}
                >
                  {p.t}
                </h3>
                <p
                  style={{
                    color: 'var(--fg-muted)',
                    fontSize: 15,
                    margin: 0,
                    lineHeight: 1.5,
                  }}
                >
                  {p.d}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </Reveal>
      </Slide>

      {/* ── Observability (Split, flipped) ────────────────────────── */}
      <Split
        nav="Observability"
        flip
        notes="A failed agent should be a tree you can read, not a mystery. Wrap the run in a trace, every model/tool call in a nested span — then replay the trace as an eval."
        kicker="Observability"
        title={
          <>
            You can't ship what you{' '}
            <span className="accent-text">can't see.</span>
          </>
        }
        body="Wrap every run in a trace and every model or tool call in a nested span. A failed agent becomes a tree you can read top to bottom — and a dataset you can replay as an eval."
        media={
          <>
            <div style={codePanel(0.14)} />
            <div style={{ position: 'relative', padding: 34, width: '100%' }}>
              <div style={{ ...card, padding: 26 }}>
                <div
                  className="foot"
                  style={{ marginBottom: 14, fontFamily: 'var(--font-mono)' }}
                >
                  trace · session 8f2a…
                </div>
                <TraceTree />
              </div>
            </div>
          </>
        }
      />

      {/* ── Close ─────────────────────────────────────────────────── */}
      <Slide
        center
        nav="Close"
        notes="Land it. The model gets the headlines; the harness gets the work done. Then take questions."
      >
        <Reveal>
          <h2 className="display" style={{ fontSize: 'clamp(36px,6.4vw,88px)' }}>
            The model is the easy part.
          </h2>
        </Reveal>
        <Build at={1}>
          <p className="subhead" style={{ marginTop: 18, marginInline: 'auto' }}>
            <span className="accent-text">Build the harness.</span>
          </p>
        </Build>
        <Build at={2}>
          <p className="foot" style={{ marginTop: 'clamp(20px,4vh,34px)' }}>
            AI_devs 4 · Builders
          </p>
        </Build>
      </Slide>
    </Deck>
  );
}
