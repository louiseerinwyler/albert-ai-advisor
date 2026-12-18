---
title: "Louise Wyler"
---
<section class="hero" id="top"><div class="wrap hero__grid">
<div class="hero__text">
<h1>Louise Wyler</h1>
<p class="hero__lede">Information Systems student at the University of Florida. I build AI-assisted tools and check their work.</p>
<p class="hero__open">Open to roles in AI workflow automation, agent development, and AI and technical consulting.</p>
<p class="hero__links"><a href="https://www.linkedin.com/in/louisewyler">LinkedIn</a> <a href="https://github.com/louiseerinwyler">GitHub</a> <a href="mailto:louiseerinwyler@gmail.com">Email</a></p>
</div>
<div class="checker" id="checker" aria-labelledby="chk-q">
<h2 class="checker__q" id="chk-q">Is this flag an error?</h2>
<p class="checker__hint">A detector circled the red point in a data series. Pick an example to see how I decide.</p>
<div class="tabs" role="tablist" aria-label="Example series">
<button class="tab" type="button" role="tab" aria-selected="true" data-s="steps">Quote steps</button>
<button class="tab" type="button" role="tab" aria-selected="false" data-s="spike">Spike that returns</button>
<button class="tab" type="button" role="tab" aria-selected="false" data-s="move">Move that stays</button>
<button class="tab" type="button" role="tab" aria-selected="false" data-s="mixed">Mixed signals</button>
<button class="tab" type="button" role="tab" aria-selected="false" data-s="zeros">Run of zeros</button>
</div>
<div class="chart">
<svg viewBox="0 0 600 290" role="img" aria-label="Line chart of an example data series with one flagged point">
<line class="g" x1="36" x2="584" y1="42" y2="42"/><line class="g" x1="36" x2="584" y1="94.5" y2="94.5"/><line class="g" x1="36" x2="584" y1="147" y2="147"/><line class="g" x1="36" x2="584" y1="199.5" y2="199.5"/>
<line class="axis" x1="36" x2="584" y1="252" y2="252"/>
<text class="lg" x="36" y="276">Time</text>
<line x1="170" x2="196" y1="271" y2="271" stroke="#17212b" stroke-width="2.6"/><text class="lg" x="202" y="275">Flagged source</text>
<line x1="320" x2="346" y1="271" y2="271" stroke="#7c8a82" stroke-width="2" stroke-dasharray="6 5"/><text class="lg" x="352" y="275">Independent source</text>
<polyline class="sb" id="pb" points=""/>
<polyline class="sa" id="pa" points=""/>
<g id="flagg"><circle class="flag" id="fc" r="14" cx="300" cy="100"/><text class="flagtxt" id="ft" x="300" y="70" text-anchor="middle">flagged</text></g>
</svg>
<div class="stamp" id="stamp" aria-hidden="true"></div>
</div>
<div class="signals">
<div class="sig"><span class="sig__k">Size of the jump</span><span class="sig__v"><i id="d1"></i><span id="v1"></span></span></div>
<div class="sig"><span class="sig__k">Value comes back</span><span class="sig__v"><i id="d2"></i><span id="v2"></span></span></div>
<div class="sig"><span class="sig__k">Other sources moved</span><span class="sig__v"><i id="d3"></i><span id="v3"></span></span></div>
</div>
<p class="why" id="why" aria-live="polite"></p>
<p class="checker__foot">Invented shapes, not real data. <a href="/projects/data-quality-analysis.html">How the scoring works</a></p>
<noscript><p class="why">This example needs JavaScript. In short: a jump of one quote step is not an error, a spike that returns with no other source moving is a likely error, and a move that stays while other sources agree is a real market move.</p></noscript>
</div>
</div></section>
<section class="sec" id="work"><div class="wrap">
<h2>Work</h2>
<p class="sec__intro">Three projects from my internship at a multistrategy investment fund, and one I built on my own. Open a row to step through how it works.</p>
<div class="ledger">
<div class="lrow" data-key="qa">
<button class="lrow__head" type="button" aria-expanded="false" aria-controls="p-qa" id="h-qa">
<span class="lrow__name">Trade Confirm QA</span><span class="lrow__what">A batch testing tool for an AI-assisted system that matches dealer trade confirmations to booked trades. I also wrote extraction prompts for new security types.</span><span class="lrow__stat">Used by operations</span><span class="lrow__chev" aria-hidden="true"></span>
</button>
<div class="lrow__panel" id="p-qa" role="region" aria-labelledby="h-qa"><div class="lrow__in"><div class="lrow__body">
<ol class="steps">
<li><button class="step" type="button" aria-selected="false">Choose trades</button><div class="step__body"><p data-what>Pick a trade type and a date range. The tool finds matching trades with read-only database queries.</p><p data-safe>It can only read, so it cannot change anything in production.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Find the PDFs</button><div class="step__body"><p data-what>Each trade's confirmation PDF is found by trade ID and date, with the account code breaking ties.</p><p data-safe>A missing PDF is its own result, not a failure.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Run the matcher</button><div class="step__body"><p data-what>The PDFs go to the matching engine in small batches, a few at a time.</p><p data-safe>A failed batch only fails its own PDFs.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Compare fields</button><div class="step__body"><p data-what>Results come back field by field: pass, fail, manual check, or PDF not found.</p><p data-safe>Earlier runs are saved, so versions can be compared.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Flag suspicious passes</button><div class="step__body"><p data-what>A pass that compared almost nothing is marked as a hollow pass, and wrong-trade matches are flagged.</p><p data-safe>The cutoff is a rule of thumb that still needs validating.</p></div></li>
</ol>
<div class="lrow__side"><div class="detail" aria-live="polite"></div>
<p class="detail__links"><a href="/projects/trade-confirm-qa.html">Read the full project</a></p><p class="detail__tags">Python, React, TypeScript, SQL</p></div>
</div></div></div></div>
<div class="lrow" data-key="expense">
<button class="lrow__head" type="button" aria-expanded="false" aria-controls="p-expense" id="h-expense">
<span class="lrow__name">Expense Report Tool</span><span class="lrow__what">An AI-assisted web tool that turns card statements and receipts into expense reports, with review and approval steps. I directed the build.</span><span class="lrow__stat">In internal testing</span><span class="lrow__chev" aria-hidden="true"></span>
</button>
<div class="lrow__panel" id="p-expense" role="region" aria-labelledby="h-expense"><div class="lrow__in"><div class="lrow__body">
<ol class="steps">
<li><button class="step" type="button" aria-selected="false">Read</button><div class="step__body"><p data-what>An AI vision model reads each receipt: merchant, date, total, tax, card digits, and type.</p><p data-safe>Fields it is not sure about stay blank, never guessed. A person confirms every receipt.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Match</button><div class="step__body"><p data-what>Each receipt is matched to a card charge: same person, same amount, close date.</p><p data-safe>Ties are never guessed, foreign currency is never converted, and duplicates are flagged.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Code and check</button><div class="step__body"><p data-what>Accounting codes are suggested from rules anyone can read, and company policy is checked before signing.</p><p data-safe>Missing purpose, attendees, or receipt confirmation blocks signing. Limits flag, but do not block.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Sign off</button><div class="step__body"><p data-what>The employee signs, accounting reviews, and an approver signs off. The company's Excel template is filled for each person.</p><p data-safe>Signatures are tied to the report, so any edit means signing again.</p></div></li>
</ol>
<div class="lrow__side"><div class="detail" aria-live="polite"></div>
<p class="detail__links"><a href="/projects/expense-report-tool.html">Read the full project</a></p><p class="detail__tags">Python, FastAPI, SQLite, an AI vision model</p></div>
</div></div></div></div>
<div class="lrow" data-key="dq">
<button class="lrow__head" type="button" aria-expanded="false" aria-controls="p-dq" id="h-dq">
<span class="lrow__name">Data Quality Analysis</span><span class="lrow__what">Are an outlier detector's flags in interest rate volatility data really errors? Try the example at the top of this page.</span><span class="lrow__stat">Offline analysis</span><span class="lrow__chev" aria-hidden="true"></span>
</button>
<div class="lrow__panel" id="p-dq" role="region" aria-labelledby="h-dq"><div class="lrow__in"><div class="lrow__body">
<ol class="steps">
<li><button class="step" type="button" aria-selected="false">Check</button><div class="step__body"><p data-what>Flags are checked against the raw time series, then the underlying quotes, starting with the biggest clusters.</p><p data-safe>I worked from samples, so I describe results as samples, not totals.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Label</button><div class="step__body"><p data-what>Samples are labelled false positive, real market move, real outlier, or unsure. Some samples were drawn blind.</p><p data-safe>The labels are few and also helped tune settings, so they overstate performance.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Score</button><div class="step__body"><p data-what>Each flag is scored on size (a z-score against recent typical moves), whether it comes back, and whether other sources moved too.</p><p data-safe>One signal alone misleads, which is why there are three.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Classify</button><div class="step__body"><p data-what>Flags become likely error, unsure, data problem, or not an outlier.</p><p data-safe>Known errors must never be classed as harmless. The build stops if one is.</p></div></li>
</ol>
<div class="lrow__side"><div class="detail" aria-live="polite"></div>
<p class="detail__links"><a href="/projects/data-quality-analysis.html">Read the full project</a> <a href="#checker">Back to the example</a></p><p class="detail__tags">Python, pandas, read-only SQL, AI assistants</p></div>
</div></div></div></div>
<div class="lrow" data-key="albert">
<button class="lrow__head" type="button" aria-expanded="false" aria-controls="p-albert" id="h-albert">
<span class="lrow__name">Albert</span><span class="lrow__what">A demo AI academic advisor for University of Florida students, built on my own time. It uses Claude tool calling to read a sample degree audit and draft a plan.</span><span class="lrow__stat">Personal project, live demo</span><span class="lrow__chev" aria-hidden="true"></span>
</button>
<div class="lrow__panel" id="p-albert" role="region" aria-labelledby="h-albert"><div class="lrow__in"><div class="lrow__body">
<ol class="steps">
<li><button class="step" type="button" aria-selected="false">Ask</button><div class="step__body"><p data-what>A student picks a suggested question or types one about requirements, courses, or graduation.</p><p data-safe>Demo mode works without a key. Live mode uses the visitor's own key.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Choose a tool</button><div class="step__body"><p data-what>Claude decides which of four tools to call: requirement check, course search, schedule plan, or program fit.</p><p data-safe>A system prompt tells it to use the tools before answering.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Run it</button><div class="step__body"><p data-what>Each tool is a JavaScript function over structured sample data, so the rules are not left to memory.</p><p data-safe>Sample data only, not official UF data.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Answer with a note</button><div class="step__body"><p data-what>Every answer ends with an advisor note listing what a human advisor must still confirm.</p><p data-safe>It is a first pass, not a replacement for an advisor.</p></div></li>
</ol>
<div class="lrow__side"><div class="detail" aria-live="polite"></div><video class="demo" controls muted playsinline preload="metadata" poster="/assets/albert-demo-poster.jpg" aria-label="A 25-second screen recording of Albert answering a question in demo mode"><source src="/assets/albert-demo.mp4" type="video/mp4"></video><p class="figcap" style="text-align:left;margin:.4rem 0 0">Screen recording of demo mode, 25 seconds.</p>
<p class="detail__links"><a href="https://louiseerinwyler.github.io/albert-ai-advisor/">Try the demo</a> <a href="https://github.com/louiseerinwyler/albert-ai-advisor">See the code</a></p><p class="detail__tags">HTML, CSS, JavaScript, the Claude API</p></div>
</div></div></div></div>
</div>
</div></section>
<section class="sec" id="mentor"><div class="wrap">
<figure class="pull">
<blockquote><p>Louise rapidly identifies the essential elements of a problem and translates them into robust, working software. She raises questions whenever a requirement is ambiguous rather than proceeding on assumption, which on several occasions prevented avoidable errors, and she incorporates review feedback promptly and thoughtfully.</p></blockquote>
<figcaption>Yanbin Lin, AI Researcher and technical mentor. The full letter is available on request.</figcaption>
</figure>
</div></section>
<section class="sec" id="skills"><div class="wrap">
<h2>Skills</h2>
<p class="sec__intro">Each dot marks a project where I used the skill.</p>
{% include skills-matrix.html %}
</div></section>
<section class="sec" id="approach"><div class="wrap">
<h2>How I check AI output</h2>
<p class="sec__intro">Six rules from the projects above, each with the example that taught me: leave blanks instead of guesses, keep the AI's first answer, and say what you measured and what you didn't.</p>
<p><a href="/approach.html">Read the six rules</a></p>
</div></section>
<section class="sec" id="timeline"><div class="wrap two">
<div>
<h2>Timeline</h2>
<ul class="tl">
<li><b>July to August 2026</b><p>Technology intern. Built the Trade Confirm QA tool and wrote extraction prompts for new security types.</p></li>
<li><b>December 2026</b><p>Two-week extension. Directed the Expense Report Tool build and the Data Quality Analysis.</p></li>
<li><b>Spring 2027</b><p>Final semester at the University of Florida, and the start of my full-time job search.</p></li>
</ul>
</div>
<div>
<h2>About</h2>
<p>I started this internship with no experience in VS Code, GitHub, SQL, or Postman, and I now use all of them regularly. I use Claude and Claude Code, and my job is to plan the work, direct the assistant, review what it produces, and test it.</p>
<p><a href="/about.html">More about me</a></p>
<p style="margin-top:14px">I also design marketing and social media graphics. <a href="/design.html">See the design work</a></p>
<h2 style="margin-top:34px">Contact</h2>
<p>I'm in my final semester at the University of Florida (spring 2027) and starting my full-time job search. I'm looking for roles in AI workflow automation, agent development, and AI and technical consulting. Email or LinkedIn is the best way to reach me.</p>
<p class="contact"><a href="https://www.linkedin.com/in/louisewyler">LinkedIn</a><a href="https://github.com/louiseerinwyler">GitHub</a><a href="mailto:louiseerinwyler@gmail.com">Email</a></p>
</div>
</div></section>
