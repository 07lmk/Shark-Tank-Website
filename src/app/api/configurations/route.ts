import { createConfiguration } from "@/lib/catalog";
import type { Selections } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const payload = body as {
    modelSlug?: unknown;
    selections?: Partial<Selections>;
  };

  if (typeof payload.modelSlug !== "string" || !payload.modelSlug) {
    return Response.json({ error: "modelSlug is required" }, { status: 400 });
  }

  const selections: Partial<Selections> = {
    size: typeof payload.selections?.size === "string" ? payload.selections.size : undefined,
    finish: typeof payload.selections?.finish === "string" ? payload.selections.finish : undefined,
    wood: typeof payload.selections?.wood === "string" ? payload.selections.wood : undefined,
    features: Array.isArray(payload.selections?.features)
      ? payload.selections.features.filter((slug): slug is string => typeof slug === "string")
      : undefined,
  };

  const configuration = await createConfiguration(payload.modelSlug, selections);

  if (!configuration) {
    return Response.json({ error: "Unknown model" }, { status: 404 });
  }

  return Response.json({ configuration }, { status: 201 });
}
