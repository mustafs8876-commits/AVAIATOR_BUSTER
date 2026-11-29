# INFX TEAM Aviator Helper

A standalone helper site for the existing Telegram Aviator game. Players open the Vercel address directly, sign in with Telegram, and can use the helper after a one-time 999 ₽ payment. The developer account listed in the bot's `DEVELOPER_IDS` gets permanent access for free.

The bot does not show a link to the site. Telegram sign-in is used to verify the account and its license. The helper estimates the chance of a crash before a chosen multiplier and can send a cashout only when the player presses the button. Aviator is random: the site cannot know the exact future crash point, place bets, or cash out automatically.

## Repository layout

- `aviator-helper/` — the Vercel site, API functions, and frontend environment example.
- `docs/SETUP.md` — deployment and connection steps.
- `docs/INFX_TEAM_bot_integration.patch` — bot-side license, checkout, and direct-login changes.

## Deploy on Vercel

1. Import this repository in Vercel and set **Root Directory** to `aviator-helper`.
2. Set `BOT_API_URL` in Vercel to the public HTTPS base URL configured as `APP_URL` on FadeHost, without an API path.
3. Deploy and copy the site's HTTPS address.
4. Set `AVIATOR_HELPER_PUBLIC_URL` on FadeHost to that address and restart the bot. It is used only to return users to the site after payment.
5. Register the Vercel domain for Telegram Login Widget with @BotFather using `/setdomain`.

Keep `BOT_TOKEN` and YooMoney credentials on FadeHost. Do not put secrets in frontend files or GitHub. Payments use the bot's existing YooMoney review flow; an administrator confirms each payment before permanent access is activated.

See [the setup guide](docs/SETUP.md) for details.
