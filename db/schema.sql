-- Guavaa.io orders. Safe to run repeatedly.
CREATE TABLE IF NOT EXISTS orders (
  id                 uuid PRIMARY KEY,
  created_at         timestamptz NOT NULL DEFAULT now(),
  status             text NOT NULL CHECK (status IN ('pending', 'paid', 'failed', 'cancelled')),
  items              jsonb NOT NULL,
  subtotal           integer NOT NULL,
  shipping           integer NOT NULL,
  total              integer NOT NULL,
  customer           jsonb NOT NULL,
  address            jsonb NOT NULL,
  paid_at            timestamptz,
  payfast_payment_id text
);
CREATE INDEX IF NOT EXISTS orders_created_at_idx ON orders (created_at DESC);
