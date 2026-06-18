"use client";

import { useMemo, useState } from "react";
import { assetsSeed } from "@/lib/mock-data";
import { Search, SlidersHorizontal } from "lucide-react";

export function MarketTicker() {
  const [query, setQuery] = useState("");
  const [risk, setRisk] = useState("All");
  const filtered = useMemo(
    () =>
      assetsSeed.filter((asset) => {
        const matches = `${asset.name} ${asset.symbol}`.toLowerCase().includes(query.toLowerCase());
        return matches && (risk === "All" || asset.risk === risk);
      }),
    [query, risk]
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm uppercase tracking-[.32em] text-cyanfx">Live universe</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Рынок как панель управления</h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="glass flex items-center gap-2 rounded-lg px-3 py-2">
            <Search size={18} className="text-white/50" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full bg-transparent text-sm outline-none placeholder:text-white/36" placeholder="Поиск монеты" />
          </label>
          <label className="glass flex items-center gap-2 rounded-lg px-3 py-2">
            <SlidersHorizontal size={18} className="text-white/50" />
            <select value={risk} onChange={(event) => setRisk(event.target.value)} className="bg-transparent text-sm outline-none">
              {["All", "Low", "Medium", "High"].map((item) => <option key={item} className="bg-panel">{item}</option>)}
            </select>
          </label>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((asset) => (
          <article key={asset.id} className="glass rounded-lg p-5 transition duration-300 hover:-translate-y-1 hover:border-cyanfx/40 hover:shadow-neon">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/48">{asset.name}</p>
                <h3 className="text-2xl font-semibold">{asset.symbol}</h3>
              </div>
              <span className={asset.change24h >= 0 ? "text-limefx" : "text-pinkfx"}>{asset.change24h}%</span>
            </div>
            <div className="mt-6 flex items-end justify-between">
              <p className="text-2xl font-semibold">${asset.price.toLocaleString("en-US")}</p>
              <p className="text-sm text-white/52">{asset.segment}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
