import "server-only";
import type { Order } from "../types";

/*
  PAYMENT GATEWAY INTEGRATION POINT. No gateway is connected, so no money is ever taken
  and orders are saved as "Awaiting payment".

  To connect one (for example Razorpay):
    1. Put the keys in .env.local; never in code or in the browser.
    2. In `start`, create the gateway order for order.quote.total and return its checkout details.
    3. Add a webhook route that verifies the gateway signature and sets the order to "Paid".
  Only the verified webhook should ever mark an order as paid.
*/
export const payments = {
  connected: false as const,
  async start(order: Order) {
    return { status: "not_connected" as const, reference: order.number };
  },
};
