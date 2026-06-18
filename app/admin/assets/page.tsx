"use client";

import { AdminShell } from "@/components/AdminShell";
import { useAppStore } from "@/lib/store";
import { Asset } from "@/lib/types";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

const empty: Asset = { id: "", symbol: "", name: "", price: 0, change24h: 0, marketCap: "$0", risk: "Medium", segment: "Layer 1" };

export default function AssetsPage() {
  const { assets, addAsset, updateAsset, deleteAsset } = useAppStore();
  const [draft, setDraft] = useState<Asset>(empty);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(false);
  const filtered = useMemo(() => assets.filter((asset) => `${asset.symbol} ${asset.name}`.toLowerCase().includes(query.toLowerCase())), [assets, query]);

  function save(event: FormEvent) {
    event.preventDefault();
    const asset = { ...draft, id: draft.id || crypto.randomUUID(), symbol: draft.symbol.toUpperCase() };
    editing ? updateAsset(asset) : addAsset(asset);
    setDraft(empty);
    setEditing(false);
  }

  return (
    <AdminShell>
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm uppercase tracking-[.32em] text-cyanfx">CRUD</p>
          <h1 className="mt-3 text-3xl font-semibold md:text-5xl">Активы</h1>
        </div>
        <label className="glass flex items-center gap-2 rounded-lg px-3 py-2">
          <Search size={18} className="text-white/50" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Realtime-поиск" className="bg-transparent outline-none placeholder:text-white/36" />
        </label>
      </div>
      <div className="grid gap-5 xl:grid-cols-[.85fr_1.15fr]">
        <form onSubmit={save} className="glass rounded-lg p-5">
          <h2 className="mb-4 text-xl font-semibold">{editing ? "Редактировать актив" : "Новый актив"}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <input required value={draft.symbol} onChange={(e) => setDraft({ ...draft, symbol: e.target.value })} placeholder="Ticker" className="rounded-lg border border-white/10 bg-white/5 px-3 py-3 outline-none focus:border-cyanfx" />
            <input required value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="Название" className="rounded-lg border border-white/10 bg-white/5 px-3 py-3 outline-none focus:border-cyanfx" />
            <input required type="number" value={draft.price} onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })} placeholder="Цена" className="rounded-lg border border-white/10 bg-white/5 px-3 py-3 outline-none focus:border-cyanfx" />
            <input required type="number" value={draft.change24h} onChange={(e) => setDraft({ ...draft, change24h: Number(e.target.value) })} placeholder="24ч %" className="rounded-lg border border-white/10 bg-white/5 px-3 py-3 outline-none focus:border-cyanfx" />
            <select value={draft.risk} onChange={(e) => setDraft({ ...draft, risk: e.target.value as Asset["risk"] })} className="rounded-lg border border-white/10 bg-panel px-3 py-3 outline-none focus:border-cyanfx">
              <option>Low</option><option>Medium</option><option>High</option>
            </select>
            <select value={draft.segment} onChange={(e) => setDraft({ ...draft, segment: e.target.value as Asset["segment"] })} className="rounded-lg border border-white/10 bg-panel px-3 py-3 outline-none focus:border-cyanfx">
              <option>Layer 1</option><option>DeFi</option><option>AI</option><option>Meme</option><option>Infrastructure</option>
            </select>
          </div>
          <button className="mt-4 inline-flex items-center gap-2 rounded-lg bg-cyanfx px-4 py-3 font-semibold text-ink"><Plus size={18} /> Сохранить</button>
        </form>
        <div className="glass overflow-hidden rounded-lg">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-white/5 text-white/52">
                <tr><th className="p-4">Тикер</th><th>Цена</th><th>24ч</th><th>Риск</th><th>Сегмент</th><th></th></tr>
              </thead>
              <tbody>
                {filtered.map((asset) => (
                  <tr key={asset.id} className="border-t border-white/10">
                    <td className="p-4"><b>{asset.symbol}</b><p className="text-white/45">{asset.name}</p></td>
                    <td>${asset.price.toLocaleString("en-US")}</td>
                    <td className={asset.change24h >= 0 ? "text-limefx" : "text-pinkfx"}>{asset.change24h}%</td>
                    <td>{asset.risk}</td>
                    <td>{asset.segment}</td>
                    <td className="space-x-2 pr-4 text-right">
                      <button onClick={() => { setDraft(asset); setEditing(true); }} className="rounded-lg border border-white/10 p-2"><Pencil size={16} /></button>
                      <button onClick={() => deleteAsset(asset.id)} className="rounded-lg border border-pinkfx/30 p-2 text-pinkfx"><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
