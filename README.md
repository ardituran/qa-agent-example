# QA agent example

Read this README in Indonesian: [readme-id.md](readme-id.md).

This repository is a public example for QA engineers. It shows how an AI agent turns a requirement into test cases. It also explains how Midas, Labs Playdev, and Labs Multica work together.

All examples in this repository are fictional. The repository contains no customer data, no office data, and no credentials.

This is the default version in simple English.

## Repo card

- What is this? A small QA agent example with one sample skill, one prompt, a fictional requirement, and a sample output. It also has a guide about Midas, Labs Playdev, and Labs Multica.
- What is it for? It shows how an agent turns a requirement into test cases with a record that a person can review. Each acceptance criterion maps to test cases, and open questions stay in a list.
- Who is it for? QA engineers, testers, and team leads who want a clear example of an AI agent in a QA workflow.
- How do I use it? Read the guide first. Then copy the skill and prompt. Compare the sample output with the fictional requirement.
- What do I need? A text editor or GitHub in a browser. There are no scripts to run.
- What are the limits? All examples are fictional. This is a sample workflow, not a tool ready for an office environment.

### Frequently asked questions

#### Is the data in this repository real?

No. The requirement and test cases are fictional. There is no customer data, no office data, no credentials, and no internal links.

#### What is the difference between the skill and the prompt?

The skill holds the full guide for how the agent works. The prompt is the task contract that you send to the agent, for example in a Multica issue body.

#### Which files have an Indonesian version?

Every guide, skill, prompt, and example has an Indonesian twin. The Docs table below lists both versions. The Indonesian README is [readme-id.md](readme-id.md).

#### Can I copy and change the skill?

Yes. The repository uses the MIT license. Keep the human review rule when you adapt the skill.

#### Do I need Midas, Labs Playdev, or Labs Multica to read this?

No. You can read every file without them. The guide explains how the three layers connect.

## Docs

| Path | Content | Indonesian version |
| --- | --- | --- |
| [docs/how-multica-works.md](docs/how-multica-works.md) | Detailed guide about Midas, Labs Playdev, and Labs Multica | [how-multica-works-id.md](docs/how-multica-works-id.md) |
| [skills/requirement-to-test-cases/SKILL.md](skills/requirement-to-test-cases/SKILL.md) | Sample QA agent skill. It turns a requirement into test cases for review | [skill-id.md](skills/requirement-to-test-cases/skill-id.md) |
| [prompts/requirement-to-test-cases.md](prompts/requirement-to-test-cases.md) | Sample task prompt for an agent | [requirement-to-test-cases-id.md](prompts/requirement-to-test-cases-id.md) |
| [examples/order-cancellation/requirement.md](examples/order-cancellation/requirement.md) | Fictional requirement with acceptance criteria | [requirement-id.md](examples/order-cancellation/requirement-id.md) |
| [examples/order-cancellation/test-cases.md](examples/order-cancellation/test-cases.md) | Sample output with test cases and open questions | [test-cases-id.md](examples/order-cancellation/test-cases-id.md) |

## How to use

1. Read section 1 of the guide for the simple picture. Read section 6 for one task from start to finish.
2. Open the sample skill. Copy it into your agent workspace if you want to try it.
3. Put the prompt in a new agent issue. Add the fictional requirement and assign the issue to the agent.
4. Compare the result with the sample output. Make sure that every acceptance criterion has a test case, then review the open questions.

## Rules I use

- People make the decisions. An agent can read requirements, write drafts, and find duplicates. A person approves the final status and the release decision.
- Every test case must link to the acceptance criterion that it covers.
- An unclear item goes to a question list. It does not become an assumption.
- Credentials never go into a document. Name the variable only. Never write the value.

## Limits

- All names, amounts, dates, and rules in the examples are fictional.
- The repository does not contain a runnable agent platform. It contains a sample skill, prompt, and output.
- The test cases in the sample output are not executed.

## License

MIT. See [LICENSE](LICENSE).

## Author

Idris Ardi, QA engineer. GitHub profile: [github.com/ardituran](https://github.com/ardituran). Resume: [idris-ardi-resume](https://github.com/ardituran/idris-ardi-resume).
