import { timingSafeEqual } from "node:crypto";
import { listOrders } from "@/lib/orders";

function authorised(req: Request) {
  const token = process.env.ADMIN_TOKEN;
  if (!token) return false; // admin disabled until a token is configured
  const given = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  const a = Buffer.from(given);
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function GET(req: Request) {
  if (!authorised(req)) return Response.json({ error: "Unauthorised" }, { status: 401 });
  return Response.json({ orders: await listOrders() });
}
