# How Midas, Labs Playdev, and Labs Multica work

This guide explains three layers that work together in a QA workspace. It uses the Feynman method. It starts with a simple picture. Then it explains each part in plain words. Then it walks through one real task. At the end, you can test yourself by explaining the system in your own words.

The guide contains no credentials, internal links, customer data, or office data.

Read this guide in Indonesian: [how-multica-works-id.md](how-multica-works-id.md).

## Contents

1. [The short answer](#1-the-short-answer)
2. [Feynman step 1: explain it to a beginner](#2-feynman-step-1-explain-it-to-a-beginner)
3. [Midas: the gateway to AI models](#3-midas-the-gateway-to-ai-models)
4. [Labs Playdev: the building where machines live](#4-labs-playdev-the-building-where-machines-live)
5. [Labs Multica: the desk and the task board](#5-labs-multica-the-desk-and-the-task-board)
6. [How the three layers work together](#6-how-the-three-layers-work-together)
7. [Common wrong ideas](#7-common-wrong-ideas)
8. [Troubleshooting in three minutes](#8-troubleshooting-in-three-minutes)
9. [Safety rules](#9-safety-rules)
10. [Feynman self-test: explain it back](#10-feynman-self-test-explain-it-back)

## 1. The short answer

Think about an office. The office has three parts.

| Layer | What it does | Office picture |
| --- | --- | --- |
| Midas | It gives the agent access to AI models | The brain |
| Labs Playdev | It keeps the runtime and containers alive | The building |
| Labs Multica | It holds tasks, comments, and results | The desk and task board |

The three layers form one chain:

> Labs Multica is the place where you work. Labs Playdev is the place where the machine lives. Midas makes the machine think.

The path for one task looks like this:

```mermaid
sequenceDiagram
    actor You
    participant M as Labs Multica
    participant P as Labs Playdev
    participant D as Midas
    You->>M: Write a task
    M->>P: Send the task to the runtime
    P->>D: Ask for a model answer
    D-->>P: Return the model answer
    P-->>M: Post the result
    M-->>You: Show the result for review
```

Each layer has a separate job. You cannot replace one layer with another.

## 2. Feynman step 1: explain it to a beginner

Imagine that you write a task on a note. You put the note on a board. A worker in another building reads the note. The worker needs to think hard, so the worker calls a helper who can use many AI models. The worker writes the answer and puts it back under your note. You read the answer and decide the next step.

That is the whole system.

- The board is Labs Multica.
- The building and the worker are Labs Playdev and the runtime.
- The helper who supplies the AI models is Midas.

Now let us open each part and look inside.

## 3. Midas: the gateway to AI models

### What is Midas

Midas is an API gateway for AI models. An API gateway is one door for many services. You send a request to one address. The gateway sends the request to the model that you select.

Midas removes the need to register with each model provider separately. You need one API key. The gateway sends the request to models from different providers.

### What is Midas for

Midas does four jobs:

1. It gives one access point for many AI models.
2. It sends each request to the selected model.
3. It tracks daily quota for each service level.
4. It records usage and cost in one dashboard.

### How an agent uses Midas

The runtime stores the API key and the base URL for Midas. The agent does not write the key in a reply.

When the agent needs a model, the runtime sends a request to Midas. The request contains the model name. Midas sends the request to the provider. The provider returns the answer. Midas sends the answer back to the runtime.

The model format looks like `midas/<model-name>`. The model list changes over time. The workspace administrator controls the list.

### What you need to know each day

- The agent is already connected to Midas. You do not configure the connection each day.
- If an agent reply is empty or stops without a result, make sure that the Midas key and quota are correct first.
- If someone asks about cost, open the Midas dashboard.
- Do not copy the Midas API key to a personal computer without permission.

### How to connect another application

An application that supports the OpenAI-compatible format can use Midas.

1. Open the provider settings in the application.
2. Create a new provider profile.
3. Select `OpenAI Compatible` as the API type.
4. Enter the base URL from the Midas portal.
5. Copy the API key from the token page in the Midas portal.
6. Paste the API key into the provider profile.
7. Select a model name and save the profile.
8. Send one short test question. If the application answers, the connection works.

Do not paste an API key into chat, a document, an issue, or a repository.

## 4. Labs Playdev: the building where machines live

### What is Labs Playdev

Labs Playdev is a browser-based Docker lab. Docker runs containers. A container is a small, isolated computer inside another computer.

You do not install Docker on your laptop. You open Labs Playdev in a browser. Then you create a container and open a terminal or a web editor.

### What is Labs Playdev for

Labs Playdev does three jobs in this design:

1. It runs the container for the agent runtime.
2. It runs the Multica server.
3. It gives a temporary place for tests, commands, and small services.

Labs Playdev is not a QA tool. Jira, Squash, or another test tool remains the place for test work. Labs Playdev is only the place where the machine runs.

### The two menus that people confuse

Labs Playdev has two main menu items. They have different jobs.

| Item | Instances | Apps |
| --- | --- | --- |
| Purpose | Try commands, test a network, learn in a terminal | Run a web service or a demo with a public link |
| Life time | Temporary. It lives only during the session | Persistent. It stays at the same address |
| After the session ends | The instance and its files disappear | The app stays alive and starts when someone opens it |
| How to open it | SSH or web editor | The app link |

Use Instances when you learn or test. Use Apps when you want to share a service at a stable address.

### Why the runtime lives here

The runtime and the Multica server run in Playdev containers. The runtime reads tasks from Multica. It loads the agent instructions and skills. Then it calls Midas when the agent needs a model.

This design gives one important benefit. You do not install agent software on your laptop. You open a browser to manage the lab. You use the Multica application to manage daily tasks.

### Limits

- An instance is temporary. Do not keep the only copy of an important file in an instance.
- Do not store production data or secret credentials in the lab.
- A service inside a container must listen on `0.0.0.0` if other people must open it.
- If a preview link returns `404` or connection refused, make sure that the service is running and the port is correct.

## 5. Labs Multica: the desk and the task board

### What is Labs Multica

Labs Multica is the workspace where you write tasks, assign agents, and read results. In this design, the Multica server runs in Labs Playdev. People often call this workspace Labs Multica.

Multica stores each task as an issue. Every comment, file link, and status stays in that issue. You can open an old issue and read the full history later.

### What is Labs Multica for

Labs Multica does five jobs:

1. It stores tasks as issues and sub-issues.
2. It assigns work to a person or an agent.
3. It starts one agent run when you assign an issue to an agent.
4. It stores comments, artifacts, evidence links, and status.
5. It gives people one place to see the state of the work.

### Important terms

| Term | Meaning |
| --- | --- |
| Issue | One task. An issue can have sub-issues |
| Sub-issue | A smaller task under a parent issue |
| Assign | Choose the worker. Assign to an agent starts one run |
| Agent | A worker with its own instructions, skills, and tools |
| Run | One agent execution from start to report |
| Workspace | A separate room with its own issues, agents, and settings |
| Instruction | A fixed rule set that the agent reads on every run |
| Skill | A guide that the agent loads when a task needs it |
| Daemon | A small program in the runtime that waits for work |
| Runtime | The machine that runs the daemon and the agent |
| Autopilot | A scheduled or triggered task for an agent |
| Gate | A human approval point before work continues |

### How an agent works in Multica

Each agent has three layers of configuration:

1. Instructions set the role, limits, writing style, and definition of done.
2. Skills explain special work, such as reading requirements or writing Gherkin.
3. Tool access gives the agent tokens or environment variables in the runtime.

Instructions and skills live in a Git repository. To change how an agent works, you edit a file in the repository. The agent reads the latest version on its next run. Git history shows who changed a rule and when.

### A safe QA pattern

A QA workspace can split work into roles. Each role has a clear limit.

| Role | Main job | Limit |
| --- | --- | --- |
| Coordinator | Split the goal into sub-issues, protect the gates, and summarize results | Does not write requirements or test cases |
| Requirement writer | Read a Jira ticket and write a requirement document | Jira is read-only |
| Test case writer | Turn requirements into test cases and find duplicates | Does not execute tests |
| Test case reviewer | Review coverage, duplicates, and quality | Changes review status and labels only |
| Execution agent | Prepare execution structure, record results, and track defects | Does not change requirements or test case content |

A normal QA flow has three human checkpoints:

1. The plan is approved first. The plan lists issues, order, risk level, and definition of done.
2. The test case package is approved item by item. The package lists coverage, assumptions, open questions, review findings, and final status.
3. The result is approved at the end. The result lists execution status, defects, and release recommendation.

Agents prepare input, drafts, and reviews. People make the decisions.

### Daily use

1. Open the issue list in the workspace.
2. Create an issue and write the request in normal language.
3. Assign the issue to the correct agent. The assignment starts a run.
4. Open the same issue to read the result. The result appears as a comment.
5. Write a correction in the same issue if the result is incomplete.
6. Open the evidence link or file before you approve the result.

### For the administrator: prepare from zero

A workspace administrator runs these commands once on the runtime host:

```bash
multica setup self-host
multica login
multica daemon start
multica daemon autostart enable
```

Then the administrator makes sure that the services are ready:

```bash
multica daemon status
multica runtime list
```

The daemon must show `running`. The runtime must show `online`. Then create a workspace, add agents, load instructions and skills, and add the required environment variables.

## 6. How the three layers work together

### What must be ready before daily use

Five things must be ready:

1. The Multica server runs in Labs Playdev.
2. The agent runtime runs in a Labs Playdev container. The daemon is running.
3. Midas is connected. The API key and model name exist in the runtime.
4. Instructions and skills exist in the workspace or in a repository that the agent can read.
5. Tool access exists as environment variables in the runtime. Examples are tokens for Jira, Squash, and GitHub.

Credentials always stay in the runtime. Never put them in an issue, a chat message, or a document.

### One task from start to finish

Example: a person asks an agent to write test cases from a requirement.

1. The person writes an issue in Labs Multica. The issue contains the goal, the requirement link, the scope, and the definition of done.
2. The person assigns the issue to an agent. Multica records the task and calls the registered runtime.
3. The runtime in Labs Playdev receives the task. The daemon starts the agent and loads the instructions and skills.
4. The agent reads the issue and the requirement. It finds unclear items.
5. The agent calls Midas when it needs to think or write. Midas sends the request to the selected model and returns the answer.
6. The agent uses allowed tools. With permission, it reads Jira or Squash through the API with the token in the runtime.
7. The agent writes the result to Multica. The result appears as a comment, a question list, or a file in a repository.
8. The person reads the result and makes a decision. The person approves the result or writes a revision request.

If the person writes a revision request, the agent reads that comment on the next run.

### Why all three layers are necessary

| Missing layer | What happens |
| --- | --- |
| Multica is down | You cannot create tasks or read results. The runtime has no task queue |
| Playdev is down | The runtime and the server stop. Tasks cannot run |
| Midas fails | The runtime can start an agent, but the agent cannot get a model answer |

## 7. Common wrong ideas

- Midas is not one model. It is a gateway to many models.
- Playdev is not a QA tool. It is the place where the machine runs. Test work stays in the test tools.
- Multica is not an AI model. It holds tasks and results. Midas supplies the model.
- An agent error does not always mean that Multica is broken. The cause can be Midas, Playdev, or a tool credential.

## 8. Troubleshooting in three minutes

Start from the outside and move inward. Stop at the first row that matches the symptom.

| Symptom | Likely layer | What to do |
| --- | --- | --- |
| A task does not move at all | Multica or the runtime | Make sure that the daemon is running and the runtime is online |
| The runtime disappears from the list | Labs Playdev | Open the lab and make sure that the container is alive |
| The agent runs but returns no answer | Midas | Make sure that the key and model name are correct |
| The agent replies but a tool fails | Jira, Squash, or GitHub | Make sure that the variable names are correct. Read the HTTP status code only |
| The result is strange and all services work | Instructions or skills | Read the agent instructions and skills again |

## 9. Safety rules

1. Never paste a key or token into chat, a document, a comment, or a repository. Name the variable only.
2. To test a key, read the HTTP status code. A `200` or `401` is enough. Do not print the token value.
3. Do not store production data or secret credentials in the Labs Playdev lab. The lab is for development and testing.
4. A write action to an external system needs approval from a person. An agent can read data and write a draft. It must wait for explicit approval before it sends a comment, changes a status, or creates a ticket.

## 10. Feynman self-test: explain it back

Answer these questions without looking at the guide. If you can answer all five, you understand the system.

1. In one sentence, what does each layer do?
2. Where does a task wait after you create it?
3. What is the difference between an Instance and an App?
4. Which layer calls Midas?
5. If an agent gives an empty answer, which layer do you test first?

Answers:

1. Multica holds tasks and results, Playdev runs the runtime and server, and Midas supplies AI models.
2. The task waits in Multica. The runtime takes it from there.
3. An Instance is temporary and lives during one session. An App stays at the same address.
4. The runtime calls Midas when the agent needs a model.
5. Test Midas first. Then test the runtime and the workspace.

One paragraph in your own words:

> Multica is the place where a person writes a task and reads the result. The runtime in Playdev runs the agent that does the task. Midas lets the agent use many AI models through one key. The task moves from Multica to Playdev, the agent thinks with Midas, and the result comes back to Multica for a person to review.
