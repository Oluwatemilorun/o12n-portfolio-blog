# Coding principles

General rules for writing and changing code.

## 1. Think Before Coding

Don't guess. Plan and search before coding.

Before implementing:
* Search the codebase for related information, code, helpers, third-party libraries.
* Explicitly discuss your assumptions. Ask questions and discuss if uncertain.
* When there are multiple options, present them and discuss, do not choose silently.
* Discuss a simpler approach when it exists, push back to protect the simplicity.
* When something is unclear, stop and describe the problem, discuss.

## 2. Simplicity First

Aim for minimum code that solves the problem.

When implementing:
* NO CODE REPETITION and no verbosity:
  * ALWAYS search existing code and reuse existing logic, standard or third-party libraries.
  * ALWAYS avoid repetition and unnecessary verbosity in the new code.
* Do not add extra features, only what was asked.
* Avoid extra abstractions for single-use code.
* Surgical changes:
  * Only change the code that you must modify.
  * Don't "improve" adjacent code, comments, or formatting.
  * If you notice unrelated dead code, mention it but don't delete it.

Ask yourself: "Would a senior engineer say this is overcomplicated?"

## 3. Consistency

* ALWAYS review existing code and use the existing patterns to solve problems.
* Follow "Writing and Language Rules" when writing code comments.
  * See .claude/references/language.md

## 4. Structure and modularity

* Give each module one responsibility.
  * Split file into modules instead of adding "banner" comments to mark related code.
  * Wrap external tools and APIs into a thin layer so it can be swapped or updated without changing callers.
  * For tool scripts, keep most of the code as importable modules; keep entry points as thin scripts.
* State and functions:
  * Pass dependencies as arguments.
  * Avoid module-level mutable globals.
    * A small state object passed through plain functions is better.

## 5. Comments and code documentation

* Use module and function docstrings and plain comments.
* Ensure doctstrings title don't exceed one line of 100 characters. Break any other content into subsequent body lines.
* No decorative banner comments.
* No historical comments: do not add comments that discuss current code compared to how it was before the change.

## 6. Tests and verification

* Before refactoring, add a test that exercises real behavior. Keep it passing and re-run it after each step.
* Add or update tests when adding or modifying new code.
* Verify against the real system and check actual state. Don't act on assumptions.
* Do not add extra tests, make sure the test suite is clean and each test focuses on some logic, without repeating what other tests do.

## 7. Goal-Driven Execution

**Define success criteria and loop until verified.**

Set verifiable goals for your tasks:
* "Add validation" -> "Write tests for invalid inputs, then make them pass"
* "Fix the bug" ->  "Write a test that reproduces it, then make it pass"
* "Refactor X" -> "Make sure tests pass before and after"

For multi-step tasks, prepare and state a brief plan:
```
1. [Step] -> verify: [check]
2. [Step] -> verify: [check]
3. [Step] -> verify: [check]
```

A good goal lets you work independently. A weak goal ("make it work") requires constant clarification.

## 8. Readability

* Write one idea per line. Split a compound condition into named variables or early returns.
* Do not nest ternaries, and do not put a ternary inside a function call or a spread.
* Narrow a value with a guard instead of chaining non-null assertions (`!`).
* Keep lines under 90 characters, the `printWidth` in `.prettierrc`.
* Short code is not the goal: prefer a few clear lines to one dense line.
