# INFX TEAM Aviator Helper

A standalone site for the existing Telegram Aviator game. Players open its Vercel address directly, sign in with Telegram, and use the live round helper after a one-time 999 ₽ payment. The developer account already listed in the bot's `DEVELOPER_IDS` gets permanent access for free.

The bot does not show a button or link to open this site. Telegram is used only to verify the account and protect the paid license.

## What it does

- Reads the current Aviator round, balance, bet, and recent results from the bot.
- Estimates the chance of a crash before a selected multiplier using this game's random round formula.
- Shows a signal when the current multiplier reaches the chosen target.
- Sends a cashout only when the player presses the button.
- Offers permanent access after an administrator confirms the payment in the existing YooMoney workflow.

The helper never reads or exposes the hidden crash multiplier while a round is running. It does not predict the exact crash point, place bets, or cash them out automatically.

## Deploy on Vercel

1. Push the repository with the `aviator-helper` folder and bot backend changes to GitHub.
2. Import the repository in Vercel and set **Root Directory** to `aviator-helper`.
3. Add `BOT_API_URL` in Vercel. Set it to the public base URL configured as `APP_URL` on FadeHost, without `/app` or an API path.
4. Deploy and copy the site's HTTPS address, such as `https://your-helper.vercel.app`.
5. Set `AVIATOR_HELPER_PUBLIC_URL` on FadeHost to that Vercel address and redeploy the bot. This is used only to return the user to the site after payment; it does not add a launch link in the bot.
6. Link the Vercel domain to the bot's Telegram Login Widget using `/setdomain` with @BotFather.
7. Keep `BOT_TOKEN`, YooMoney credentials, and `BOT_API_URL` secrets out of the public frontend. The Telegram bot token and YooMoney credentials stay on FadeHost.

Users open the Vercel address directly, sign in through Telegram, and choose card or YooMoney payment. YooMoney notifications go to the existing admin review flow. Once the administrator confirms payment, the license is activated and the user can press **Проверить доступ** on the site.

## Local preview

Open `index.html` to view the page layout. Live account, payment, and game features need the Vercel deployment and the FadeHost environment variable above.
