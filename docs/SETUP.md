# Vercel setup

1. Import the repository in Vercel and choose `aviator-helper` as the **Root Directory**. The `index.html`, `api/`, and `lib/` files are inside this folder.
2. In Vercel project settings, add `BOT_API_URL` with the public HTTPS base address already configured as `APP_URL` on FadeHost. Use the base address only, without `/app` or an API path.
3. Deploy, then copy the HTTPS address Vercel assigns to the site.
4. In FadeHost, add `AVIATOR_HELPER_PUBLIC_URL` with that Vercel address as its value, then restart/redeploy the bot. The bot uses it only as the return address after payment; it does not add a site link to the bot.
5. In @BotFather, set the Telegram Login Widget domain to the Vercel domain with `/setdomain`.
6. Make sure the bot-side changes from [the integration patch](INFX_TEAM_bot_integration.patch) are included in the bot project. Keep `BOT_TOKEN` and YooMoney credentials on FadeHost.

The helper costs 999 ₽ once for permanent access. The owner account listed in `DEVELOPER_IDS` is free. YooMoney payments still require administrator confirmation in the bot.
