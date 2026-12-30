# Repo notes

Repo overview, FAQ, and docs index kept out of [README.md](../README.md). Read this in Indonesian: [repo-card-id.md](repo-card-id.md).

## Repo card

- **What is this?** A small QA agent example: one sample skill, one prompt, a fictional requirement, and a sample output. It also has a guide about Midas, Labs Playdev, and Labs Multica.
- **What is it for?** Showing how an agent turns a requirement into test cases with a trail a person can check: acceptance criteria mapped to test cases, and open questions listed instead of guessed.
- **How do I read it?** For the agent example, read [SKILL.md](../skills/requirement-to-test-cases/SKILL.md), then [test-cases.md](../examples/order-cancellation/test-cases.md). For the Multica guide, start at section 1 of [how-multica-works.md](how-multica-works.md).
- **What do I need?** A text editor or GitHub in a browser. There are no scripts to run.
- **What are the limits?** All examples are fictional. There is no customer data, no office data, and no credentials. This is a sample workflow, not a tool ready for an office environment.

### FAQ

**Is the data in this repo real?** No. The requirement and test cases are fictional. There is no customer data, no office data, no credentials, and no internal links.

**What is the difference between the skill and the prompt?** The skill in [SKILL.md](../skills/requirement-to-test-cases/SKILL.md) holds the full guide for how the agent works. The prompt in [requirement-to-test-cases.md](../prompts/requirement-to-test-cases.md) is the task contract sent to the agent, for example in a Multica issue body.

**Which files have an Indonesian version?** Every guide, skill, prompt, and example has an Indonesian twin, listed in the Docs table below. The Indonesian README is [readme-id.md](../readme-id.md).

## Docs

| Path | Content | Indonesian version |
| --- | --- | --- |
| [how-multica-works.md](how-multica-works.md) | Detailed guide about Midas, Labs Playdev, and Labs Multica | [how-multica-works-id.md](how-multica-works-id.md) |
| [SKILL.md](../skills/requirement-to-test-cases/SKILL.md) | Sample QA agent skill. It turns a requirement into test cases for review | [skill-id.md](../skills/requirement-to-test-cases/skill-id.md) |
| [requirement-to-test-cases.md](../prompts/requirement-to-test-cases.md) | Sample task prompt for an agent | [requirement-to-test-cases-id.md](../prompts/requirement-to-test-cases-id.md) |
| [requirement.md](../examples/order-cancellation/requirement.md) | Fictional requirement with acceptance criteria | [requirement-id.md](../examples/order-cancellation/requirement-id.md) |
| [test-cases.md](../examples/order-cancellation/test-cases.md) | Sample output with test cases and open questions | [test-cases-id.md](../examples/order-cancellation/test-cases-id.md) |
