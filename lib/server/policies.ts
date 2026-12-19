import type { Section } from "../types";

/*
  Starting text for the policy pages; the owner edits it in the admin panel under Pages.
  {email}, {phone}, {address} and {shipping rates} are filled in from Store settings when a page is shown.
  [Square brackets] mark facts still to be supplied.
*/
const sections = (list: [string, string][]): Section[] => list.map(([heading, body]) => ({ heading, body }));
const UPDATED = "Last updated 19 December 2026.";

export const ARRIVAL = "We send orders within 2 to 3 working days. After that, delivery usually takes 4 to 7 working days.";
export const RETURNS = "We replace or refund anything that arrives damaged, faulty or incorrect. Please tell us within 24 hours of delivery, with photos. We don’t take returns for a change of mind.";

export const SHIPPING = {
  intro: `Where we deliver, what it costs and how long it takes. ${UPDATED}`,
  seo: "Candle Craftsman delivers across India. Orders are sent within 2 to 3 working days and usually arrive 4 to 7 working days later.",
  sections: sections([
    ["Where we deliver", "We deliver to addresses across India that our courier partners can reach. If your PIN code can’t be served, we will contact you and refund anything you have paid.\n\nWe don’t ship outside India at present."],
    ["Shipping charges", "{shipping rates}\n\nThe exact charge is shown in your cart and at checkout before you place the order."],
    ["When your order is sent", "We pack and send orders within 2 to 3 working days. Working days are Monday to Saturday, not counting public holidays."],
    ["When it arrives", "Once sent, most orders arrive in 4 to 7 working days. Remote areas, festivals and bad weather can add time, so please order early if the candle is a gift for a set date.\n\nThese times are estimates. If your order is running late, write to us and we will follow it up with the courier."],
    ["Following your order", "Your order page shows whether the order is packed, shipped or delivered. If you have an account, you will find all your orders there."],
    ["Your address", "Please check the address, PIN code and phone number before you order. If something is wrong, contact us straight away. We can change it only until the order is sent."],
    ["If a parcel doesn’t arrive", "If your order is lost on the way, we will send a replacement or refund you in full."],
    ["Contact", "Email {email} or call {phone}, and include your order number."],
  ]),
};

export const RETURNS_PAGE = {
  intro: `What to do if something is not right. ${UPDATED}`,
  seo: "If a Candle Craftsman order arrives damaged, faulty or incorrect, tell us within 24 hours of delivery for a replacement or refund.",
  sections: sections([
    ["What we put right", "If a candle arrives damaged, faulty or different from what you ordered, we will replace it or refund you. You won’t pay anything extra."],
    ["Tell us within 24 hours", "Email {email} within 24 hours of delivery. Include your order number, a short note on what is wrong, and clear photos of the candle, its label and the packaging.\n\nPlease keep the candle and its packaging, and don’t light it, until we have replied."],
    ["What happens next", "We will look at your photos and reply by email. If we need the item back, we will arrange the pickup and pay for it. You can choose a replacement or a refund. If the candle is out of stock, we will refund you."],
    ["What we can’t take back", "We don’t accept returns or exchanges for a change of mind, or because a fragrance was not what you imagined. We can’t take back candles that have been lit, or damage caused after delivery.\n\nHandmade candles can vary a little in colour and surface. That is normal and not a fault."],
    ["Cancelling an order", "You can cancel for a full refund at any time before the order is sent. Contact us as soon as you can with your order number."],
    ["Refunds", "Refunds go back to the payment method you used. We start the refund within [5 working days: confirm] of approving it. Your bank may take a few more days to show it."],
    ["Your rights", "This policy does not take away any right you have under Indian consumer law, including the Consumer Protection Act, 2019."],
  ]),
};

export const PRIVACY = {
  intro: `What we collect, why we need it and the choices you have. ${UPDATED}`,
  seo: "How Candle Craftsman collects, uses and protects your personal information.",
  sections: sections([
    ["Who we are", "Candle Craftsman is run by [registered business name], {address}. We are responsible for the personal information described here."],
    ["What we collect", "When you order: your name, email, phone number, delivery address and what you bought.\n\nWhen you create an account: your name, email and password. We store the password only in a scrambled form that we can’t read.\n\nWhen you write to us, review a candle or join our email list: what you send us, with your name or email address."],
    ["How we use it", "We use your information to take and deliver orders, handle refunds, answer questions, show approved reviews, keep the site secure, and meet tax and legal duties.\n\nWe send news and offers only if you have signed up for them."],
    ["Payments", "Payments are handled by [payment provider]. Your card, UPI or bank details are entered with the provider. We don’t see or store your full card number."],
    ["Who we share it with", "We share only what is needed with the companies that help us run the store: couriers, our payment provider, and our website hosting and email services. We may also share information when the law requires it.\n\nWe don’t sell your personal information."],
    ["Cookies and browser storage", "If you sign in, we set one cookie that keeps you signed in for up to 30 days. Your cart, wishlist and coupon are saved in your own browser.\n\nWe don’t use advertising or tracking cookies. Some photos and videos load from other services, which may receive your IP address when they do."],
    ["How long we keep it", "We keep order records for as long as tax and accounting law requires. We keep account details until you ask us to delete them, and your email address on our list until you ask us to remove it."],
    ["Your choices", "You can ask us for a copy of your information, or to correct or delete it. You can also leave our email list or withdraw your consent at any time. Email {email}. We may need to check that the request comes from you, and we may have to keep some records by law."],
    ["Children", "This store is for adults. If you are under 18, please ask a parent or guardian to order for you."],
    ["Questions and complaints", "Contact our grievance officer, [name], at {email} or {phone}. We will acknowledge your complaint within 48 hours and aim to resolve it within one month.\n\nIf we change this policy, we will post the new version here with a new date."],
  ]),
};

export const TERMS = {
  intro: `The terms that apply when you use this site or place an order. ${UPDATED}`,
  seo: "Terms for using the Candle Craftsman website and ordering our handmade soy wax candles.",
  sections: sections([
    ["About us", "This site is run by [registered business name], {address}. GSTIN: [GST number, if registered]. You can reach us at {email} or {phone}."],
    ["Using the site", "You must be 18 or older to place an order. Please give correct details, keep your password private, and don’t misuse the site or try to disrupt it."],
    ["Our candles", "Our candles are handmade, so small differences in colour, texture and finish are normal. Colours may also look slightly different on your screen."],
    ["Prices", "Prices are in Indian rupees. Shipping is shown separately before you order. [Confirm: prices include GST.]\n\nWe may change prices at any time, but not for an order you have already placed. If a price is clearly wrong, we will contact you and you can confirm the right price or cancel for a full refund."],
    ["Orders", "Your order is accepted when we send it. If we can’t fulfil it, for example because an item is out of stock, we will tell you and refund anything you have paid.\n\nYou can cancel at any time before the order is sent."],
    ["Payment", "The ways you can pay are shown at checkout. We send an order once payment is confirmed."],
    ["Coupons", "One coupon can be used per order. Coupons can’t be exchanged for cash, and some need a minimum spend."],
    ["Delivery and returns", "Our Shipping and Returns & refunds pages are part of these terms."],
    ["Candle safety", "A lit candle is an open flame. Never leave it unattended. Keep it away from children, pets, draughts and anything that can catch fire, and burn it on a level, heat-safe surface.\n\nAlways follow the instructions that come with your candle."],
    ["Reviews", "You can review a candle when you are signed in. Reviews must be honest and your own. We check them before they appear and may decline any that are abusive, false or off topic."],
    ["Our content", "The Candle Craftsman name, logo, text and photos belong to us or are used with permission. Please don’t use them commercially without asking us first."],
    ["Responsibility", "We are responsible for the candles we sell as Indian law requires. We are not responsible for damage caused by using a candle against its safety instructions, or for delays outside our control.\n\nNothing in these terms limits a right that the law does not allow us to limit."],
    ["Law and disputes", "Indian law applies to these terms, and disputes go to the courts of [city]. This does not affect your right to go to a consumer commission. Please contact us first so we can try to put things right.\n\nOur grievance officer is [name], at {email}."],
    ["Changes", "We may update these terms. The version on this page when you order is the one that applies to that order."],
  ]),
};
