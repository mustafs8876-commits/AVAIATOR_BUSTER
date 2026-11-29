# Vercel setup

1. Deploy the `aviator-helper` folder from this bundle, or use the same folder already added to the INFX TEAM repository. Select it as Vercel's Root Directory.
2. Set Vercel's `BOT_API_URL` to the FadeHost app base URL currently used as `APP_URL` by the bot.
3. After Vercel gives you the site URL, set `AVIATOR_HELPER_PUBLIC_URL` to that URL in FadeHost and redeploy the bot. The bot does not contain a website launch button; this address is used only to return users after payment.
4. Register the Vercel domain with the Telegram Login Widget using @BotFather `/setdomain`.
5. Payments use the bot's current YooMoney flow. The admin confirms each payment; then the site unlocks lifetime access. The owner account is free.

The patch file contains the bot-side license, checkout, and direct-login API changes. Those changes are also present in the local INFX TEAM repository.
