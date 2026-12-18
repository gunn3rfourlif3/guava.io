import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { Pool } from "pg";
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

type Store = {
  create(o: Order): Promise<Order>;
  get(id: string): Promise<Order | undefined>;
  list(): Promise<Order[]>;
  update(id: string, patch: Partial<Pick<Order, "status" | "paidAt" | "payfastPaymentId">>): Promise<Order | undefined>;
};

/* ---------- Postgres (production): used whenever DATABASE_URL is set ---------- */

const g = globalThis as unknown as { __guavaaPool?: Pool };
const pool = () => (g.__guavaaPool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 5 }));

type Row = {
  id: string; created_at: Date; status: OrderStatus; items: Order["items"]; subtotal: number; shipping: number;
  total: number; customer: Customer; address: Address; paid_at: Date | null; payfast_payment_id: string | null;
};
const fromRow = (r: Row): Order => ({
  id: r.id,
  createdAt: r.created_at.toISOString(),
  status: r.status,
  items: r.items,
  subtotal: r.subtotal,
  shipping: r.shipping,
  total: r.total,
  customer: r.customer,
  address: r.address,
  ...(r.paid_at ? { paidAt: r.paid_at.toISOString() } : {}),
  ...(r.payfast_payment_id ? { payfastPaymentId: r.payfast_payment_id } : {}),
});

const pgStore: Store = {
  async create(o) {
    await pool().query(
      `INSERT INTO orders (id, created_at, status, items, subtotal, shipping, total, customer, address)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [o.id, o.createdAt, o.status, JSON.stringify(o.items), o.subtotal, o.shipping, o.total, JSON.stringify(o.customer), JSON.stringify(o.address)],
    );
    return o;
  },
  async get(id) {
    if (!/^[0-9a-f-]{36}$/i.test(id)) return undefined;
    const { rows } = await pool().query<Row>("SELECT * FROM orders WHERE id = $1", [id]);
    return rows[0] ? fromRow(rows[0]) : undefined;
  },
  async list() {
    const { rows } = await pool().query<Row>("SELECT * FROM orders ORDER BY created_at DESC LIMIT 500");
    return rows.map(fromRow);
  },
  async update(id, patch) {
    const { rows } = await pool().query<Row>(
      `UPDATE orders SET
         status = COALESCE($2, status),
         paid_at = COALESCE($3, paid_at),
         payfast_payment_id = COALESCE($4, payfast_payment_id)
       WHERE id = $1 RETURNING *`,
      [id, patch.status ?? null, patch.paidAt ?? null, patch.payfastPaymentId ?? null],
    );
    return rows[0] ? fromRow(rows[0]) : undefined;
  },
};

/* ---------- JSON file (local development only, when DATABASE_URL is not set) ---------- */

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
const fileStore: Store = {
  create: (o) => serial(async () => { const all = await load(); all.push(o); await save(all); return o; }),
  get: async (id) => (await load()).find((o) => o.id === id),
  list: async () => (await load()).sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  update: (id, patch) =>
    serial(async () => {
      const all = await load();
      const i = all.findIndex((o) => o.id === id);
      if (i < 0) return undefined;
      all[i] = { ...all[i], ...patch };
      await save(all);
      return all[i];
    }),
};

const store = (): Store => {
  if (process.env.DATABASE_URL) return pgStore;
  if (process.env.NODE_ENV === "production") throw new Error("DATABASE_URL must be set in production");
  return fileStore;
};

export const createOrder = (o: Order) => store().create(o);
export const getOrder = (id: string) => store().get(id);
export const listOrders = () => store().list();
export const updateOrder = (id: string, patch: Partial<Pick<Order, "status" | "paidAt" | "payfastPaymentId">>) => store().update(id, patch);
