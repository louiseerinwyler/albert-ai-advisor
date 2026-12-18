---
title: "How I check AI output"
---

Across three projects, the AI was rarely the hard part. The hard part was knowing when to trust what it said. These are the six rules I now work by, each with the example that taught me. They come from my internship projects, described generically.

## Let it say "I don't know"
A receipt reader that guesses is worse than one that leaves a field blank, because a wrong total looks exactly like a right one. In the [Expense Report Tool](/projects/expense-report-tool.html), anything the AI isn't sure of stays empty for a person to fill in. A blank is a visible problem. A guess is an invisible one.

## Keep the first answer
When a person corrects the AI, I keep both: the AI's first answer and the correction, side by side. That turns every correction into a measurement, so accuracy can be worked out later from real use instead of guessed.

## Never confirm automatically
Even when the AI is probably right, a person confirms. Speed comes from making confirmation quick, with a button for the clear cases, not from skipping it. Anything signed is tied to the report, so a later edit means signing again.

## Look for passes that proved nothing
While testing a system that matches documents to records, I found results marked "pass" after almost nothing had been compared, for example when a scanned page could not be read. A pass only means something if enough was checked. In [Trade Confirm QA](/projects/trade-confirm-qa.html) I flag these as "hollow passes" and treat them as unverified. The cutoff is a rule of thumb, and I say so.

## Ask whether other sources agree
In the [Data Quality Analysis](/projects/data-quality-analysis.html), a sudden jump in one series could be an error or a real market move. The tiebreaker was whether independent sources moved too. A real move shows up in other places, and an error usually does not. One signal alone misleads, so I look at the size of the jump, whether it comes back, and whether others agree.

## Say what you measured, and what you didn't
My hand labels were few, and I also used them to tune settings, so they overstate how well the rules work. I describe the results as consistent with careful judgement, not as an accuracy figure. I would rather make a smaller claim I can defend than a bigger one I can't.

## A checklist you can copy
Questions I ask before trusting AI output:

- What does it do when it isn't sure?
- Can I see its first answer next to the correction?
- Who confirms the result, and can they undo it?
- Could it have passed without checking anything?
- Does anything independent agree?
- What have I measured, and what haven't I?
