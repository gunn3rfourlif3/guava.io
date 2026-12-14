import DeviceArt from "@/components/DeviceArt";

export const metadata = { title: "Brand — Guava.io" };

const palette = [
  { name: "Stealth Ink", hex: "#0B0C0E", bg: "bg-ink", text: "text-white" },
  { name: "Gunmetal", hex: "#2A3138", bg: "bg-gunmetal", text: "text-white" },
  { name: "Haze Blue", hex: "#C1CAE0", bg: "bg-haze", text: "text-ink" },
  { name: "Guava Pink", hex: "#FF5C8A", bg: "bg-guava", text: "text-ink" },
  { name: "Signal Lime", hex: "#C8F560", bg: "bg-lime", text: "text-ink" },
];

const tags = [
  { t: "Machined shells", cls: "left-6 top-6" },
  { t: "Tactile controls", cls: "right-6 top-6" },
  { t: "Cold-storage security", cls: "left-1/3 bottom-6" },
];

export default function Brand() {
  return (
    <div id="board" className="bg-grid reg relative overflow-hidden text-white">
      <div className="mx-auto max-w-7xl px-8 py-14">
        <p className="label text-lime">Brand board · v1</p>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="relative min-h-[420px] rounded-3xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-2">
            <div className="grid h-full grid-cols-3 place-items-center gap-2">
              <DeviceArt kind="wallet" tone="dark" className="h-52 w-52" />
              <DeviceArt kind="recorder" tone="light" className="h-72 w-72" />
              <DeviceArt kind="watch" tone="dark" className="h-52 w-52" />
            </div>
            {tags.map((c) => (
              <span key={c.t} className={`glass label absolute rounded-xl px-3 py-2 text-ink ${c.cls}`}>{c.t}</span>
            ))}
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <p className="label text-white/50">Logo</p>
            <div className="mt-6 flex items-center gap-3 text-4xl font-bold tracking-tight">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-guava">
                <span className="h-4 w-4 rounded-full bg-lime" />
              </span>
              <span>guava<span className="text-guava">.io</span></span>
            </div>
            <p className="label mt-10 text-white/50">Voice</p>
            <p className="mt-3 text-white/80">Confident, a little nostalgic, never noisy. Specs over slogans.</p>
            <p className="label mt-8 text-white/50">Tagline</p>
            <p className="mt-3 text-xl font-semibold">Tomorrow&rsquo;s hardware, <span className="text-guava">yesterday&rsquo;s soul.</span></p>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div>
            <p className="label text-white/50">Typography font hierarchy</p>
            <p className="mt-4 text-6xl font-bold leading-none tracking-tight">GUAVA.IO</p>
            <p className="mt-3 text-2xl font-semibold">Space Grotesk — headlines &amp; body</p>
            <p className="mt-6 font-mono text-lg tracking-widest">ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
            <p className="font-mono text-lg tracking-widest">0123456789 R3 499</p>
            <p className="label mt-3 text-lime">IBM Plex Mono — labels, specs &amp; prices</p>
          </div>
          <div>
            <p className="label text-white/50">Retro-futurist colour palette</p>
            <div className="mt-4 grid grid-cols-5 gap-3">
              {palette.map((c) => (
                <div key={c.hex}>
                  <div className={`${c.bg} ${c.text} grid aspect-[3/4] place-items-end rounded-xl border border-white/15 p-2`} />
                  <p className="mt-2 text-sm font-semibold leading-tight">{c.name}</p>
                  <p className="label text-white/50">{c.hex}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
