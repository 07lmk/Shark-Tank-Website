import { createOrder } from "@/lib/catalog";
import type { Customer } from "@/lib/types";

export const dynamic = "force-dynamic";

function clean(value: unknown, max = 240): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const payload = body as {
    items?: unknown;
    customer?: Record<string, unknown>;
  };

  if (!Array.isArray(payload.items) || payload.items.length === 0) {
    return Response.json({ error: "Your cart is empty." }, { status: 400 });
  }

  const items = payload.items
    .map((raw) => {
      const entry = raw as Record<string, unknown>;
      const configurationId =
        typeof entry.configurationId === "string" ? entry.configurationId : "";
      const quantity = Number(entry.quantity);
      return {
        configurationId,
        quantity: Number.isFinite(quantity) ? quantity : 1,
      };
    })
    .filter((item) => item.configurationId.length > 0)
    .slice(0, 20);

  if (items.length === 0) {
    return Response.json({ error: "No valid items in cart." }, { status: 400 });
  }

  const rawCustomer = payload.customer ?? {};
  const customer: Customer = {
    name: clean(rawCustomer.name, 120),
    email: clean(rawCustomer.email, 160),
    phone: clean(rawCustomer.phone, 40),
    address: clean(rawCustomer.address, 200),
    city: clean(rawCustomer.city, 100),
    region: clean(rawCustomer.region, 100),
    postalCode: clean(rawCustomer.postalCode, 30),
    country: clean(rawCustomer.country, 80) || "United States",
    notes: clean(rawCustomer.notes, 600),
  };

  if (customer.name.length < 2) {
    return Response.json({ error: "Please enter your full name." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (customer.address.length < 4 || customer.city.length < 2) {
    return Response.json({ error: "A delivery address and city are required." }, { status: 400 });
  }

  try {
    const order = await createOrder({ items, customer });
    return Response.json({ reference: order.reference, order }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "UNKNOWN";
    if (message === "EMPTY_ORDER") {
      return Response.json(
        { error: "We could not find those configurations. Please rebuild your cart." },
        { status: 409 },
      );
    }
    console.error("[orders] failed", error);
    return Response.json({ error: "Could not place the order. Please try again." }, { status: 500 });
  }
}
