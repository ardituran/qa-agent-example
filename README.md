# QA agent example

This repository shows a small QA agent workflow. It has two parts.

The first part is a sample QA agent skill. It includes a prompt, a fictional requirement, and a sample output. The second part is a guide about Midas, Labs Playdev, and Labs Multica. The guide explains how the three layers work together.

All examples in this repository are fictional. The repository contains no customer data, no office data, and no credentials.

This is the default version in simple English. Read the Indonesian version in [readme-id.md](readme-id.md).

Repo overview, FAQ, and docs index: [docs/repo-card.md](docs/repo-card.md).

## Where to start

If Midas, Labs Playdev, and Labs Multica are new to you, read [docs/how-multica-works.md](docs/how-multica-works.md). Section 1 gives the simple picture. Section 6 follows one task from start to finish.

If you want to see an agent output, read [examples/order-cancellation/test-cases.md](examples/order-cancellation/test-cases.md). Compare it with the fictional requirement in the same folder.

## Rules I use

- People make the decisions. An agent can read requirements, write drafts, and find duplicates. A person approves the final status and the release decision.
- Every test case must link to the acceptance criterion that it covers.
- An unclear item goes to a question list. It does not become an assumption.
- Credentials never go into a document. Name the variable only. Never write the value.

## Author

Idris Ardi, QA engineer. Profile and resume: [github.com/ardituran](https://github.com/ardituran).
