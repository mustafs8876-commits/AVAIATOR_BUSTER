const { URL } = require("node:url");

async function proxyAviator(req, res, route, method, authRequired = true) {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
  res.setHeader("Pragma", "no-cache");

  if (req.method !== method) {
    res.setHeader("Allow", method);
    return res.status(405).json({ error: "Метод запроса не поддерживается." });
  }

  const loginData = req.headers["x-telegram-login-data"];
  if (authRequired && (typeof loginData !== "string" || !loginData || loginData.length > 8192)) {
    return res.status(401).json({ error: "Войдите через Telegram, чтобы продолжить." });
  }

  const configuredBase = process.env.BOT_API_URL;
  if (!configuredBase) {
    return res.status(503).json({ error: "Адрес игрового сервера ещё не настроен." });
  }

  let target;
  try {
    const base = new URL(configuredBase);
    if (base.protocol !== "https:") throw new Error("HTTPS required");
    target = new URL(route, base.toString().endsWith("/") ? base : base.toString() + "/");
    if (target.origin !== base.origin) throw new Error("Unexpected upstream origin");
  } catch (_error) {
    return res.status(503).json({ error: "Проверьте адрес игрового сервера в настройках Vercel." });
  }

  let body;
  if (method === "POST") {
    if (req.body && typeof req.body === "object") body = JSON.stringify(req.body);
    else if (typeof req.body === "string" && req.body.length <= 2048) body = req.body;
    else body = "{}";
  }

  try {
    const upstream = await fetch(target.toString(), {
      method,
      headers: {
        "Accept": "application/json",
        ...(authRequired ? { "X-Telegram-Login-Data": loginData } : {}),
        ...(method === "POST" ? { "Content-Type": "application/json" } : {})
      },
      ...(method === "POST" ? { body } : {}),
      signal: AbortSignal.timeout(10000),
      cache: "no-store"
    });
    const responseBody = await upstream.text();
    res.setHeader("Content-Type", upstream.headers.get("content-type") || "application/json; charset=utf-8");
    return res.status(upstream.status).send(responseBody);
  } catch (_error) {
    return res.status(502).json({ error: "Игровой сервер не ответил. Попробуйте ещё раз." });
  }
}

module.exports = { proxyAviator };
