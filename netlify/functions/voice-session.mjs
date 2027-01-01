// À placer dans le dépôt sous : netlify/functions/voice-session.mjs
export default async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

  const response = await fetch("https://api.fish.audio/v1/agent/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.FISH_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ agent_id: "24d7285dfabe4ffb8de6e2d71ccc30f4" }),
  });

  if (!response.ok) {
    console.error("Fish Audio", response.status, await response.text());
    return Response.json({ error: "session_failed" }, { status: 502 });
  }
  return new Response(await response.text(), {
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
};

export const config = { path: "/voice-session" };
