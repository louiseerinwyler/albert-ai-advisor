# Albert: an AI academic advisor (demo)

Students at the University of Florida often can't get an advising appointment when they need one. Albert is a first-pass AI academic advisor: it reads a degree audit, finds the gaps, answers questions about certificates, minors and graduate programs, and drafts a semester-by-semester plan. Every major recommendation ends with an advisor note listing what a human advisor still needs to confirm.

**Try it:** open the live page (GitHub Pages link) and click any suggested question on the left.

## How it works

- One HTML file (plain HTML, CSS and JavaScript, nothing to install)
- Calls the Anthropic Messages API with `fetch` (REST + JSON) and uses Claude **tool calling** in an agent loop
- Claude decides which of four tools to call, each a JavaScript function over structured JSON data:
  - `check_degree_requirements`: gap analysis by requirement group
  - `search_courses`: courses by requirement or topic, with prerequisite checks
  - `build_schedule_plan`: a term-by-term plan to graduation
  - `check_program_fit`: how a certificate, minor or graduate program fits completed work
- A system prompt tells Albert to use tools before answering and to end with an advisor note

## Two modes

- **Demo mode (default):** the six suggested questions run the real tool functions and show prepared answers. No API key needed.
- **Live mode:** paste your own Anthropic API key in the bar at the top to ask open-ended questions. The key stays in the page's memory only and is never saved.

## How I built it

I started from my own degree audit, which couldn't be exported cleanly, so I captured it section by section and structured it into JSON. I built Albert with AI coding assistants (Claude, including the Claude extension in VS Code), describing what I wanted, testing each version by asking the questions I'd bring to an advisor, and fixing what broke. This shareable version uses a sample student instead of my real record.

## Limits

- The student, grades and GPA are sample data
- Course details (credits, prerequisites, terms offered) and certificate and program rules are illustrative, not official UF catalog data
- It doesn't connect to UF's systems
- Live mode calls the API directly from the browser, which is fine for a personal demo but a public deployment would need a small backend to keep keys private

- ## Project structure
index.html          page structure
css/styles.css      all styling
js/data.js          sample student, requirements, courses, programs
js/tools.js         the four tool definitions and the functions that run them
js/prompt.js        system prompt
js/demo-answers.js  canned answers for demo mode
js/agent.js         demo mode and the live agent loop (Anthropic Messages API)
js/ui.js            sidebar, chat rendering, and page wiring

## Next steps

- Parse UF's degree audit export directly instead of hand-structuring it
- Move the API call behind a small backend
- Load course and program rules from the official catalog
