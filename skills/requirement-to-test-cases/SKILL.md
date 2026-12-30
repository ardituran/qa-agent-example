# Skill: requirement to test cases

This is a sample QA agent skill. You can copy it and adapt it. The skill turns a requirement into a test case draft for review by a person.

Read this skill in Indonesian: [skill-id.md](skill-id.md).

## When to use this skill

Use this skill when:

- a requirement or acceptance criteria need test cases,
- a team needs to know whether test cases cover all acceptance criteria,
- unclear items must be separated from test cases that are already clear.

## Inputs

The agent needs these inputs:

1. A requirement link or the requirement text.
2. The list of acceptance criteria. Include IDs when they exist.
3. The risk level: `high`, `medium`, or `low`.
4. The scope. State which part needs test cases and which part must wait.
5. A comparison source, such as old test cases in Squash.

If an input is missing, write `Data not available.` in the report. Do not guess.

## Steps

### 1. Read and map the acceptance criteria

- Rewrite each acceptance criterion as one testable line.
- Give each criterion a trace ID, for example `AC-01` and `AC-02`.
- Separate real acceptance criteria from placeholder notes.

### 2. Mark unclear items

- If a rule is unclear or conflicts with another rule, add it to the `Open questions` list.
- Write one question that a person can answer. Add the effect of a wrong answer.
- Do not turn an assumption into a test case without an open source.

### 3. Check for duplicate test cases

- Name the old test case that already covers the same acceptance criterion.
- If an old test case exists, propose to reuse or update it. Do not create a duplicate.

### 4. Write test cases

- Add one positive test case and one negative test case for criteria about money, orders, authentication, or data integrity.
- Write a clear precondition, runnable steps, and a result that a tester can see.
- Use Gherkin (`Given`, `When`, `Then`) or a step table when the task asks for it.
- Set priority to `HIGH`, `MEDIUM`, or `LOW`. Add a short reason.
- Add the acceptance criterion ID to each test case.

### 5. Report

The report must contain:

- the count of acceptance criteria, test cases by priority, and negative test cases,
- the test case list with ID, priority, and acceptance criterion ID,
- the `Open questions` list,
- old test cases that need an update or a stop, when they exist,
- scope limits that the agent did not cover.

## Test case format

```markdown
### TC-01: <short title>

- AC: AC-01
- Priority: HIGH
- Precondition: <initial state>
- Steps:
  1. <action>
  2. <action>
- Expected result: <result that a tester can see>
- Note: <optional, for example an assumption or an open item>
```

## Limits

- Do not run test cases in the application.
- Do not change old test cases without approval.
- Do not set the status to `Approved` without a decision from a reviewer or a person.
- Do not invent data. Write `Data not available.` when data is missing.
- Do not write credentials or internal links in the output.
