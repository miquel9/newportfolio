const limits = { name: 80, reply: 120, message: 2000 } as const;

/** Reenvía el formulario al Telegram de Miquel. En el README se explica cómo crear el bot. */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ error: "invalid" }, { status: 400 });
  const data = body as Record<string, unknown>;
  if (data.website) return Response.json({ ok: true });

  const fields: Record<string, string> = {};
  for (const [key, max] of Object.entries(limits)) {
    const value = data[key];
    if (typeof value !== "string" || !value.trim() || value.length > max) {
      return Response.json({ error: "invalid" }, { status: 400 });
    }
    fields[key] = value.trim();
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) {
    console.error("Contacto: faltan TELEGRAM_BOT_TOKEN o TELEGRAM_CHAT_ID");
    return Response.json({ error: "unavailable" }, { status: 503 });
  }

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chat,
      text: `Mensaje desde el portfolio\n\nDe: ${fields.name}\nResponder a: ${fields.reply}\n\n${fields.message}`,
    }),
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);

  if (!response?.ok) {
    console.error("Contacto: Telegram no ha aceptado el mensaje", response?.status ?? "sin respuesta");
    return Response.json({ error: "unavailable" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
