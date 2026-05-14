# Claude Code Instructions

## Primary Directive

**Read AGENTS.md first.** It contains the authoritative rules and patterns for this project.

Follow all guidance in `AGENTS.md` as the baseline for:
- Technical decisions (Angular 21, standalone components, signals, prerender compatibility)
- Architecture patterns (static content-first, no heavy abstractions unless requested)
- Asset handling (check `angular.json` for paths, understand that `src/assets` are served from site root)
- When to read additional `.ai/` guides

## Key Rules from AGENTS.md

- **Treat as a marketing website first**, not a complex application
- **Preserve prerender compatibility by default**
- Use **Tailwind for layout/styling**, SCSS as needed
- **Standalone components** are default (no NgModules for new work)
- Use `changeDetection: ChangeDetectionStrategy.OnPush` on components
- Use **signals for local state**, native control flow (`@if`, `@for`, `@switch`) in templates
- **No CMS, API fetching, or heavy state management** unless explicitly requested
- **Keep changes small and clear**

## Reading the Guides

When working on a task:

1. Start with `AGENTS.md` (this repo's guide)
2. Open **one or two** relevant files from `.ai/`:
   - `.ai/onboarding.md` — project setup
   - `.ai/architecture.md` — structure & patterns
   - `.ai/code-style.md` — coding conventions
   - `.ai/content-pages.md` — page management
   - `.ai/seo.md` — SEO practices
   - `.ai/media.md` — image/asset handling
   - `.ai/tooling.md` — build & deployment
   - `.ai/task-execution.md` — workflow guidance

3. Read `.ai/decisions/index.md` **only if** the task may affect durable policy or if you're unsure whether a rule is temporary or permanent

## Durable Decisions

Long-lived repo-wide rules are stored in `.ai/decisions/`, not scattered across documentation. Check there for historical context if a rule seems ambiguous.

## Custom GPT Sync

When a task changes something an external Custom GPT should know (routes, pages, navigation, layout, styling, or durable rules), update:
- `.ai/custom-gpt.md` (main instructions, under 8000 chars)
- `.ai/custom-gpt/*.md` (detailed knowledge files, uploaded to Custom GPT)

Keep `.ai/custom-gpt.md` as raw copy-paste content only—no wrappers or descriptions.
