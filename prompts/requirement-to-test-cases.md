# Sample prompt: requirement to test cases

You can write this task text in a Multica issue or send it to an agent.

```markdown
Goal        : Turn the fictional "Order Cancellation" requirement into a test case draft.
Input       : examples/order-cancellation/requirement.md
Risk level  : high, because the feature touches order status, refunds, and stock.
Scope       : Write test cases for AC-01 to AC-04. Do not write test cases for
              voucher rules until a person answers the open question.
Output      : The test case list, the acceptance criterion map, and the open question list.
Definition of done : Every acceptance criterion is testable. At least one positive
              and one negative test case cover cancellation and refunds.
Limits      : Do not run test cases. Do not invent data. Mark assumptions.
```

In Multica, write a prompt like this in the issue body. Assign the issue to the agent. The result appears as a comment in the same issue.

Read this prompt in Indonesian: [requirement-to-test-cases-id.md](requirement-to-test-cases-id.md).
