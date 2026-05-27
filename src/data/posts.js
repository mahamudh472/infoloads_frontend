export const posts = [
  {
    slug: 'ai-coding-agents-in-real-projects',
    title: 'Using AI Coding Agents in Real Projects',
    excerpt:
      'How to pair with AI coding tools without losing code quality, context, or engineering judgment.',
    author: 'Ayaan Rahman',
    date: 'May 22, 2026',
    readTime: '6 min read',
    category: 'AI Coding',
    content: `
## AI Works Best With Clear Boundaries

AI coding tools are strongest when the task has a visible shape: a failing test, a focused component, a small refactor, or a feature with well-defined acceptance criteria.

The mistake is treating an agent like a magic button. The better workflow is closer to pairing: give it context, review the diff, run the tests, and keep ownership of the architecture.

## Useful Agent Tasks

Good tasks for AI coding agents usually have a narrow surface area:

- Convert a component to a new design system.
- Add tests around an existing utility.
- Explain a confusing module before editing it.
- Generate a first draft of repetitive UI or API wiring.
- Find likely regressions after a dependency upgrade.

The key is to keep the agent close to the code and close to the feedback loop.

## Review Still Matters

AI can move quickly, but speed does not remove responsibility. Review for security, performance, accessibility, and maintainability.

\`\`\`js
const reviewChecklist = [
  'Does the change match the existing pattern?',
  'Are edge cases covered?',
  'Can a teammate understand this next week?'
];
\`\`\`

When the human keeps the judgment and the agent helps with execution, the workflow becomes genuinely useful.
`
  },
  {
    slug: 'building-better-rag-features',
    title: 'Building Better RAG Features',
    excerpt:
      'Practical notes on retrieval quality, source grounding, and making AI features useful inside production apps.',
    author: 'Mira Chowdhury',
    date: 'May 16, 2026',
    readTime: '7 min read',
    category: 'AI Systems',
    content: `
## Retrieval Quality Comes First

Most RAG problems are retrieval problems before they are model problems. If the right documents never reach the model, the answer will feel vague or wrong no matter how polished the prompt is.

Start by measuring whether your system retrieves the expected source for common user questions.

## Chunk for the Reader and the Model

Chunking should preserve meaning. Splitting documents every fixed number of characters is easy, but it often cuts through a concept at the worst possible point.

Better chunks usually follow natural structure:

1. Headings and subheadings.
2. Short sections with a single idea.
3. Tables or code examples kept intact.
4. Metadata that preserves source, date, and ownership.

## Show the Source

Users trust AI answers more when they can inspect where the answer came from. Source links, citations, and quoted snippets make the system easier to verify.

> A grounded AI feature should help users move faster without asking them to trust blindly.

That is the difference between a demo and a product feature.
`
  },
  {
    slug: 'frontend-performance-for-ai-products',
    title: 'Frontend Performance for AI Products',
    excerpt:
      'AI interfaces need fast loading, streaming feedback, and resilient states because users spend more time waiting on work.',
    author: 'Jannat Chowdhury',
    date: 'May 9, 2026',
    readTime: '5 min read',
    category: 'Frontend',
    content: `
## AI Apps Have Different Waiting States

Traditional apps often wait on quick database reads. AI apps may wait on generation, tool calls, retrieval, or multi-step workflows.

That means frontend performance is not only about the initial bundle. It is also about making progress visible and recoverable.

## Stream When You Can

Streaming gives users immediate feedback. Even when the final answer takes time, the interface feels more alive because the user can see work happening.

Good streaming UI should include:

- A clear active state.
- Partial content that remains readable.
- Retry and stop controls.
- Error states that preserve user input.

## Keep the Interface Stable

Avoid layout jumps while content is generated. Reserve space for responses, keep action buttons predictable, and make long outputs easy to scan.

\`\`\`css
.response-panel {
  min-height: 220px;
  overflow-wrap: anywhere;
}
\`\`\`

The best AI product interfaces make waiting feel understandable instead of mysterious.
`
  },
  {
    slug: 'what-to-watch-in-developer-tools',
    title: 'What to Watch in Developer Tools',
    excerpt:
      'A quick field guide to the trends shaping editors, CI, observability, and AI-assisted software work.',
    author: 'Omar Faruq',
    date: 'May 2, 2026',
    readTime: '4 min read',
    category: 'DevTools',
    content: `
## Developer Tools Are Moving Toward Context

The next wave of developer tools is less about isolated commands and more about context-aware workflows. Editors understand repositories, CI understands ownership, and AI tools understand open files, tests, and recent changes.

This shift makes tools feel less like utilities and more like collaborators in the software process.

## Watch These Areas

Several categories are changing quickly:

- AI-assisted code review.
- Local agents that can run tests and edit files.
- Observability tools that explain incidents in plain language.
- CI systems that prioritize likely failures.
- Documentation tools that stay closer to the codebase.

## The Winning Tools Will Be Boring in the Right Places

Great developer tools still need reliability. A flashy assistant is not useful if it breaks trust, hides important details, or creates noisy diffs.

The best tools will feel calm, inspectable, and easy to override.
`
  }
];
