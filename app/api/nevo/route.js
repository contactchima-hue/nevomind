import { askNevo } from "@/lib/wavespeed";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Send a JSON message." }, { status: 400 });
  }

  const result = await askNevo(body?.message);
  if (!result.ok) {
    return Response.json({ error: result.error }, { status: result.status });
  }

  return Response.json({ reply: result.reply });
}
