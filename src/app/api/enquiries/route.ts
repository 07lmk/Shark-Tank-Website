import { createEnquiry } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const payload = body as Record<string, unknown>;
  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const city = typeof payload.city === "string" ? payload.city.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const kind = typeof payload.kind === "string" ? payload.kind.slice(0, 40) : "demo";

  if (name.length < 2) {
    return Response.json({ error: "Please tell us your name." }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const saved = await createEnquiry({ name, email, city, message, kind });

  if (!saved) {
    return Response.json({ error: "We could not save that. Try again shortly." }, { status: 500 });
  }

  return Response.json({ ok: true });
}
