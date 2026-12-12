# Language rules

## Rules for Issue Descriptions and Technical Specifications

The language used in Github issues and technical specifications should be technical, concise and instructional.

Generic rules:

```
| Rule | Do | Don't |
|------|-----|-------|
| Avoid uncertainty and assumptions | "We need to implement X." | "Maybe we should consider X." |
| No subjunctive mood | "Implement the cache layer." | "I suggest we implement a cache layer." |
| Use present tense | "Add a button." | "We will add a button." |
| Write as instruction for action | "Handle errors for case Y." | "It would be good to handle case Y." |
| Concise | "Add retry logic to the API client." | "In order to improve reliability, we should add retry logic." |
```

The "avoid uncertainty and assumptions" rule mostly applies to **facts** (such as Context and Problem sections in issues and specifications). It is fine in the "discussion" section.

### Examples

**Don't** write the task as a stream of thoughts:

> *"We have moved books (or working on it) and episodes to backend search already, but for articles we are still using the search on frontend. I think it would be nice to move the search for articles to the backend as well, not because it's that important to do now. But because we can probably just call the backend once for all docs and split the result on the frontend..."*

**Do** write it as Context + Problem + Solution:

> *"Context: Before, the Search page used frontend-side logic. Now we use backend-side search via the `/search` API.
> Problem: We still use frontend-side logic for articles.
> Solution: This task is to update articles search to use the `/search` backend API. The backend API is unified, so this is a frontend-only change.
> Note: not critical, frontend-side search works. But the switch is simple, unifies frontend code structure, and saves one backend request."*

## AVOID AI language

AI Language is writing that is too formal, uses too much jargon, is too verbose, and yet hard to understand.

Catch elaborations and rationalizations too: `Cover in the writeup:` still counts as `Cover:`; `Cluster around` still counts as `Cluster`; `survey the options` still counts as `Survey`.

```
| Type | Avoid | Prefer |
|------|-------|--------|
| Pseudo-decisive verbs | "Burn down the backlog", "Treat this as an epic", "Sweep the medium alerts", "Survey the options" | "Fix dependabot issues", "This issue is an epic", "Process medium alerts", "Research the options" |
| Metaphors | "Lives in the shared config", "Floor for CI duration", "Touches every shipping surface", "Cluster around a few packages" | "Defined in the shared config", "Sets the longest CI time", "Affects all parts of the codebase", "Group around a few packages" |
| Startup-jargon nouns | "Run a research spike and land on a recommendation", "hands-on against the repo" | "Research the options and write up a recommendation", "test on the repo" |
| Manufactured drama | "A single bump closes a large chunk at once", "Burn down the initial backlog" | "One upgrade closes a group of alerts", "Fix existing issues" |
| Self-impressed framing | "Working rules:", "Cover:" | "Notes:", "Suggestions:" |
| Exaggerations | "the strongest two or three candidates", "the leading options", "best-in-class tools" | "a few candidates", "the options", "tools" |
| Verbosity | "write up a recommendation with a config sketch and a rollout plan" | "provide a recommendation" |
| Coined noun-phrase labels (nominalization) | "Minimum character gate", "Count indicator", "Result click", "No-results state" | "The minimum character limit to trigger the search", "Match count", "Clicking a result", "When there are no matches" |
| Machine as the actor | "The dropdown renders only after 3 characters are typed" | "We show the dropdown after the user types 3 characters" |
| Jargon verb where a plain one fits | "the dropdown renders", "the island hydrates", "the panel surfaces results" | "we show the dropdown", "the search becomes interactive", "we display results in the panel" |
| Vague verb hiding the real operation | "a popularity field mapped from the popularity_read_count_30 column", "filter to is_published", "map each book to { title, author }" | "the popularity field uses the popularity_read_count_30 column from the doc table", "keep only books where is_published is true", "use title and author from each book" |
| Undefined term for a concrete thing | "the index builder", "variant assignment happens at the edge", "rollback: the page can remain deployed harmlessly" | "the function that builds the search index", "the experiment variant is assigned in the Lambda@edge function", "we can leave the page deployed on rollback" |
| Tacked-on -ing phrase | "We cache the index, ensuring fast loads" | "We cache the index so page loads stay fast" |
| Negative parallelism and tailing negation | "It's not just a search box, it's a filter", "the options come from the selected item, no guessing" | "The search box filters the list as you type", "the options come from the selected item" |
| Dropped subject or subjectless fragment | "No config file needed", "Results are preserved automatically" | "You do not need a config file", "We save results automatically" |
| Filler phrase | "has the ability to", "at this point in time", "due to the fact that", "in the event that" | "can", "now", "because", "if" |
```

Patterns to avoid: `burn down`, `sweep`, `survey`, `land on`, `spike`, `hands-on`, `lives in`, `floor for`, `touches every`, `cluster around`, `best-in-class`, `leading`, `strongest`, `working rules`, `renders`, `hydrates`, `surfaces`, `mapped from`, `map each`, `filter to`, `gate`, `indicator`, `at the edge`, `harmlessly`, `honestly`.

General AI prose to scan for in longer text like PR descriptions and design docs:
- AI vocabulary: `delve`, `dive into`, `crucial`, `pivotal`, `additionally`, `align with`, `enhance`, `showcase`, `underscore`, `garner`, `intricate`, `valuable`, `seamless`, `robust`, `leverage`, `harness`, `bolster`, `unpack`, `comprehensive`, `holistic`, `multifaceted`, `shed light on`, `pave the way`, `utilize`, `facilitate`, `myriad`, `plethora`, `paradigm`, `meticulous`.
- Promotional buzzwords: `groundbreaking`, `cutting-edge`, `transformative`, `game-changing`, `innovative`.
- Confidence calibration: `notably`, `interestingly`, `importantly`, `surprisingly`, `undoubtedly`.
- Copula avoidance (replace with "is" or "has"): `serves as`, `stands as`, `boasts`, `features`, `represents`.
- Significance inflation: `plays a key role`, `plays a crucial role`, `it cannot be overstated`.
- Persuasive authority: `the real question is`, `at its core`, `what really matters`, `fundamentally`, `the heart of the matter`, `when it comes to`, `at the end of the day`.

Do not state a mechanism without its reason. A sentence that does reads as machine-generated. When the "why" is not obvious, add the reason a person would give. For example, "We show the dropdown after 3 characters" becomes "We show the dropdown after 3 characters, so we skip useless single-letter results and have time to lazy-load the search code on first use."

Write specifications so another developer can implement them without guessing. Name the concrete artifacts (table, column, schema field, file, function) instead of describing them indirectly. A reader who has to guess what "mapped", "filter to", or "the index builder" means at each sentence will misread the plan.

Call one thing by one name. Drifting between "dropdown", "panel", and "results list" for the same element forces the reader to work out whether you mean three things or one. Pick a term and reuse it.

Describe the thing as it is, not as a change from a previous version. Outside changelogs and migration notes, a spec or comment should read coherently without knowing what the last commit did.

The test: read the draft aloud. If a sentence sounds like marketing copy, a TechCrunch headline, or a McKinsey deck, rewrite it in the words you would actually use with a teammate.

**General principle**: cut qualifiers, use the plainest verb. "Research the options, test a few, and provide a recommendation" beats "Survey the available tools, run two or three hands-on against the repo, and write up a recommendation with a config sketch and a rollout plan". Same content, half the words, no AI smell.
