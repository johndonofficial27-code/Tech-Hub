# Tech Hub Telegram assistant

This is a free-tier Cloudflare Worker for the Tech Hub Electronics website. It uses Telegram webhooks for customer messages and one daily Cron Trigger for a channel post. It continues to run when your phone and computer are offline. No always-on computer or paid server is required.

## Included

- Transparent automated welcome and guided menu.
- A product menu for monitors, Samsung phones and accessories, iPhones, HP laptops, and a robot vacuum/mop.
- Business IT / RFQ handoff to WhatsApp.
- Link to the public channel `@naielectronicsstores`.
- One rotating product offer posted daily at 10:00 Nairobi time, with a supplied photo when available.
- A secret protected `/setup` route for registering Telegram's webhook.

The bot only handles private chats after the customer presses Start. It does not send unsolicited direct messages, scrape people, or try to evade Telegram spam controls. Channel posts are only sent to the owner's channel.

## Setup

1. In Telegram, open the official `@BotFather`, create a new bot for Tech Hub, and copy the token. Keep the token private.
2. In Cloudflare, open the `tech-hub-bot` Worker, choose **Settings → Runtime variables and secrets → Add variable**, then add `BOT_TOKEN` as a **Secret** in Production. Paste the BotFather token only in the Value field.
3. Add the bot to `@naielectronicsstores` as an administrator with permission to post.
4. Open `https://tech-hub-bot.johndonofficial27.workers.dev/setup` once to register Telegram's webhook. The Worker securely derives its webhook verification secret from the private bot token, so no extra keys are needed.
5. Share `https://t.me/YOUR_NEW_BOT_USERNAME` in your channel and website. Customers need to press Start before the bot can privately respond.

## Free-plan limits and privacy

Cloudflare's current free Workers plan documents 100,000 requests per day, a 10 ms CPU limit per HTTP or scheduled invocation, and up to five Cron Triggers per account. Each update is a small webhook, and the daily channel post uses a single scheduled invocation. Cloudflare can impose limits or experience downtime; this is free hosting, not a paid uptime guarantee. See [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) and [Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/).

The bot does not save customer names, phone numbers, or chat history. It does not use an AI service. If a request is outside the menu answers, the customer gets a WhatsApp link and chooses whether to send their question.
