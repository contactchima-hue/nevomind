const WAVESPEED_CHAT_URL = "https://llm.wavespeed.ai/v1/chat/completions";
const WAVESPEED_MODEL = "deepseek/deepseek-v4-flash";

function redact(value, secret) {
  const text = typeof value === "string" ? value : "";
  if (!secret || !text) return text;
  return text.split(secret).join("[redacted]");
}

function upstreamMessage(payload) {
  const error = payload?.error;
  if (typeof error === "string") return error;
  if (error && typeof error.message === "string") return error.message;
  if (typeof payload?.message === "string" && payload?.code && payload.code !== 200) {
    return payload.message;
  }
  return "";
}

export async function askNevo(message) {
  const apiKey = process.env.WAVESPEED_API?.trim();
  if (!apiKey) {
    return { ok: false, status: 500, error: "WAVESPEED_API is not configured." };
  }

  const prompt = typeof message === "string" ? message.trim() : "";
  if (!prompt || prompt.length > 500) {
    return { ok: false, status: 400, error: "Enter a message up to 500 characters." };
  }

  let response;
  try {
    response = await fetch(WAVESPEED_CHAT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: WAVESPEED_MODEL,
        max_tokens: 180,
        temperature: 0.4,
        messages: [
          {
            role: "system",
            content:
              "You are Nevo, the assistant shown on the Nevo landing page. Reply in two or three short sentences. Help turn the request into a clear next step. Do not claim you already booked travel, sent money, or contacted anyone.",
          },
          { role: "user", content: prompt },
        ],
      }),
    });
  } catch {
    return { ok: false, status: 502, error: "Nevo could not reach WaveSpeed." };
  }

  const raw = await response.text();
  let payload;
  try {
    payload = JSON.parse(raw.trim());
  } catch {
    return {
      ok: false,
      status: 502,
      error: `WaveSpeed returned an unreadable response (${response.status}).`,
    };
  }

  const reply = payload?.choices?.[0]?.message?.content;
  const failure = upstreamMessage(payload);
  if (!response.ok || payload?.error || typeof reply !== "string" || !reply.trim()) {
    const detail = redact(failure, apiKey).slice(0, 240);
    const status = response.status === 401 || response.status === 403 ? response.status : 502;
    return {
      ok: false,
      status,
      error: detail || `WaveSpeed did not return a reply (${response.status}).`,
    };
  }

  return { ok: true, reply: reply.trim() };
}
