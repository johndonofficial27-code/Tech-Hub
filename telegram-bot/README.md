# Tech Hub Telegram assistant

This is a free-tier Cloudflare Worker for the Tech Hub Electronics website. It uses Telegram webhooks for customer messages and one daily Cron Trigger for a channel post. It continues to run when your phone and computer are offline. No always-on computer or paid server is required.

## Included

- Transparent automated welcome and guided menu.
- Monitor offer details and links to the public product pages.
- Business IT / RFQ handoff to WhatsApp.
- Link to the public channel `@naielectronicsstores`.
- One rotating, factual product offer posted daily at 10:00 Nairobi time.
- A secret protected `/setup` route for registering Telegram's webhook.

The bot only handles private chats after the customer presses Start. It does not send unsolicited direct messages, scrape people, or try to evade Telegram spam controls. Channel posts are only sent to the owner's channel.

## Setup required before launch

1. In Telegram, open the official `@BotFather`, create a new bot for Tech Hub, and copy the token. Keep the token private.
2. Create or sign in to a Cloudflare account and open a terminal with Node.js 20 or newer.
3. In this folder, run `npx wrangler login` and follow the browser sign-in.
4. Add the bot token as an encrypted secret: `npx wrangler secret put BOT_TOKEN`. Paste the token only into the terminal prompt.
5. Generate two different random strings containing only letters, digits, `_` and `-`. Add them as secrets with `npx wrangler secret put WEBHOOK_SECRET` and `npx wrangler secret put SETUP_KEY`. Do not use the bot token as either value.
6. Add the new bot to `@naielectronicsstores` as an administrator with permission to post.
7. Deploy with `npx wrangler deploy`. Cloudflare prints the Worker address.
8. Register Telegram's webhook by sending a POST to `<WORKER_URL>/setup` with the header `x-setup-key: <your SETUP_KEY>`. In PowerShell, use `Invoke-RestMethod -Method Post -Uri 'https://YOUR-WORKER.workers.dev/setup' -Headers @{ 'x-setup-key' = 'YOUR_SETUP_KEY' }`.
9. Share `https://t.me/YOUR_NEW_BOT_USERNAME` in your channel and website. Customers need to press Start before the bot can privately respond.

The provided daily schedule is `0 7 * * *` UTC, which is 10:00 in Nairobi. Set `DAILY_POSTING` to `false` in `wrangler.jsonc` and redeploy if you want to pause posts.

## Free-plan limits and privacy

Cloudflare's current free Workers plan documents 100,000 requests per day, a 10 ms CPU limit per HTTP or scheduled invocation, and up to five Cron Triggers per account. Each update is a small webhook, and the daily channel post uses a single scheduled invocation. Cloudflare can impose limits or experience downtime; this is free hosting, not a paid uptime guarantee. See [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) and [Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/).

The bot does not save customer names, phone numbers, or chat history. It does not use an AI service. If a request is outside the menu answers, the customer gets a WhatsApp link and chooses whether to send their question.
