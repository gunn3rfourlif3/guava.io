import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Address, Customer } from "./checkout-schema";

export type OrderStatus = "pending" | "paid" | "failed" | "cancelled";

export type Order = {
  id: string;
  createdAt: string;
  status: OrderStatus;
  items: { slug: string; name: string; qty: number; unitPrice: number }[];
  subtotal: number;
  shipping: number;
  total: number;
  customer: Customer;
  address: Address;
  paidAt?: string;
  payfastPaymentId?: string;
};

/**
 * Minimal JSON-file order store. Fine for a single server (local, VPS). It will NOT
 * persist on serverless hosts, so swap the four exports below for Postgres before
 * deploying somewhere with an ephemeral filesystem. Callers only use this interface.
 */
const file = () => process.env.ORDERS_FILE ?? path.join(process.cwd(), "data", "orders.json");

let queue: Promise<unknown> = Promise.resolve();
const serial = <T,>(fn: () => Promise<T>): Promise<T> => {
  const run = queue.then(fn, fn);
  queue = run.catch(() => {});
  return run;
};

async function load(): Promise<Order[]> {
  try {
    return JSON.parse(await readFile(file(), "utf8")) as Order[];
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw e;
  }
}

async function save(orders: Order[]) {
  await mkdir(path.dirname(file()), { recursive: true });
  const tmp = `${file()}.tmp`;
  await writeFile(tmp, JSON.stringify(orders, null, 2));
  await rename(tmp, file());
}

export const createOrder = (o: Order) =>
  serial(async () => {
    const all = await load();
    all.push(o);
    await save(all);
    return o;
  });

export const getOrder = async (id: string) => (await load()).find((o) => o.id === id);

export const listOrders = async () => (await load()).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

export const updateOrder = (id: string, patch: Partial<Order>) =>
  serial(async () => {
    const all = await load();
    const i = all.findIndex((o) => o.id === id);
    if (i < 0) return undefined;
    all[i] = { ...all[i], ...patch };
    await save(all);
    return all[i];
  });
