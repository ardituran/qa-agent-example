# Sample output: order cancellation test cases

This document is a sample output from [requirement.md](requirement.md). All data is fictional.

Read this document in Indonesian: [test-cases-id.md](test-cases-id.md).

## Summary

- Acceptance criteria: 4
- Test cases: 8 (HIGH: 5, MEDIUM: 2, LOW: 1)
- Negative test cases: 4
- Open questions: 2

## Acceptance criterion map

| AC | Test cases | Coverage status |
| --- | --- | --- |
| AC-01 | TC-01, TC-02 | Covered |
| AC-02 | TC-03 | Covered |
| AC-03 | TC-04, TC-05, TC-06 | Covered |
| AC-04 | TC-07, TC-08 | Covered |

## Test cases

### TC-01: Buyer cancels an order that is not paid yet

- AC: AC-01
- Priority: HIGH
- Precondition: The buyer is logged in. An order has status `Waiting for Payment`. The order has one product and the product stock is 5.
- Steps:
  1. Open the order details.
  2. Select `Cancel Order`.
  3. Confirm the cancellation.
- Expected result: The order status becomes `Cancelled`. The product stock returns to 5. The buyer sees a cancellation success message.
- Note: Main positive flow.

### TC-02: Stock returns after a cancellation of an unpaid order

- AC: AC-01
- Priority: MEDIUM
- Precondition: The first product stock is 5. The buyer orders 2 products. The stock becomes 3 and the order status is `Waiting for Payment`.
- Steps:
  1. Cancel the order.
  2. Open the product page in the store.
- Expected result: The product stock returns to 5. No double stock is created.
- Note: Check stock data integrity.

### TC-03: Buyer cannot cancel an order that is already shipped

- AC: AC-02
- Priority: HIGH
- Precondition: The logged-in buyer has an order with status `Shipped`.
- Steps:
  1. Open the order details.
  2. Look at the `Cancel Order` button.
- Expected result: The cancel button is disabled. The buyer sees a message that the order is in delivery. The order status remains `Shipped`.
- Note: Negative flow.

### TC-04: Full refund for a paid order

- AC: AC-03
- Priority: HIGH
- Precondition: An order has status `Paid`, the amount is Rp150,000, and the buyer paid with a credit card.
- Steps:
  1. Cancel the order.
  2. Look at the refund status and the transaction on the original payment method.
- Expected result: The full amount of Rp150,000 returns to the original credit card within 24 hours after the cancellation succeeds. The refund status is recorded as complete.
- Note: Covers AC-03. Pay attention to the money amount and the order status.

### TC-05: The refund must not be less than the paid amount

- AC: AC-03
- Priority: HIGH
- Precondition: An order has status `Paid` with a discount of Rp20,000 from a price of Rp100,000. The buyer pays Rp80,000.
- Steps:
  1. Cancel the order.
  2. Look at the refund amount.
- Expected result: The refund amount is Rp80,000, which is the amount that the buyer paid. The refund is not Rp100,000 and not Rp0.
- Note: Check the money amount.

### TC-06: Refund deadline of 24 hours

- AC: AC-03
- Priority: MEDIUM
- Precondition: A paid order is cancelled on 2026-01-01 at 10:00 WIB. WIB is UTC+7.
- Steps:
  1. Look at the refund status on 2026-01-02 at 09:59 WIB.
  2. Look at the refund status on 2026-01-02 at 10:00 WIB.
- Expected result: The refund is complete before or at the 24-hour limit. The status is not still waiting after the limit.
- Note: Boundary value. The time data is fictional.

### TC-07: A second cancellation is not allowed

- AC: AC-04
- Priority: HIGH
- Precondition: An order already has status `Cancelled`.
- Steps:
  1. Open the order details.
  2. Try to start a cancellation through the button or a direct link.
- Expected result: The cancellation action is not available or it is rejected. The order status remains `Cancelled`. No second refund occurs.
- Note: Negative flow and data integrity.

### TC-08: Cancellation by an unauthorized user

- AC: AC-04
- Priority: LOW
- Precondition: An order belongs to Buyer A. The logged-in user is Buyer B.
- Steps:
  1. Open the order details of Buyer A.
  2. Try to cancel the order.
- Expected result: The user cannot see the details or cancel the order of Buyer A. The order status does not change.
- Note: Check access rights. All data is fictional.

## Open questions

| ID | Question | Effect of a wrong answer |
| --- | --- | --- |
| MK-01 | Does the store return a used voucher to the buyer account when an order is cancelled? | Adds positive and negative test cases for voucher return |
| MK-02 | Can a buyer cancel part of the products in one order? | Adds coverage for partial cancellation and money calculation |

## Notes

The test cases above are not executed. A person holds the final status and approval.
