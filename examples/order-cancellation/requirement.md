# Fictional requirement: buyer cancels an order

This document is an example. All names, amounts, and rules are fictional.

Read this requirement in Indonesian: [requirement-id.md](requirement-id.md).

## Context

An online store has an order cancellation feature. A buyer opens the order details and selects `Cancel Order` when the order status still permits cancellation.

## Acceptance criteria

- AC-01: A buyer can cancel an order with status `Waiting for Payment`. The order status changes to `Cancelled` and the product stock becomes available again.
- AC-02: A buyer cannot cancel an order with status `Shipped`. The cancel button is disabled and the buyer sees a message that the order is in delivery.
- AC-03: For an order with status `Paid`, cancellation returns the full amount to the original payment method within 24 hours after the cancellation succeeds.
- AC-04: After an order is cancelled, the buyer cannot request a second cancellation for the same order.

## Open items

- Does the store return a used voucher to the buyer account? No rule exists yet.
- Can a buyer cancel part of the products in one order? No rule exists yet.
