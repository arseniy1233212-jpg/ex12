"use client";

import { AdminShell } from "@/components/AdminShell";
import { useAppStore } from "@/lib/store";
import { Signal } from "@/lib/types";
import { Archive, Pencil, Plus, Trash2 } from "lucide-react";
import { FormEvent, useState } from "react";

const empty: Signal = { id: "", asset: "BTC", title: "", confidence: 70, status: "Draft" };

export default function SignalsPage() {
  const { signals, addSignal, updateSignal, deleteSignal } = useAppStore();
  const [draft, setDraft] = useState<Signal>(empty);
  const [editing, setEditing] = useState(false);

  function save(event: FormEvent) {
    event.preventDefault();
    const signal = { ...draft, id: draft.id || crypto.randomUUID(), asset: draft.asset.toUpperCase() };
    editing ? updateSignal(signal) : addSignal(signal);
    setDraft(empty);
    setEditing(false);
  }

  return (
    <AdminShell>
      <p className="text-sm uppercase tracking-[.32em] text-pinkfx">Signals</p>
      <h1 className="mt-3 text-3xl font-semibold md:text-5xl">Торговые сигналы</h1>
      <div className="mt-6 grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
        <form onSubmit={save} className="glass rounded-lg p-5">
          <h2 className="mb-4 text-xl font-semibold">{editing ? "Редактировать сигнал" : "Новый сигнал"}</h2>
          <input required value={draft.asset} onChange={(e) => setDraft({ ...draft, asset: e.target.value })} placeholder="Актив" className="mb-3 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-3 outline-none focus:border-cyanfx" />
          <input required value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="Описание сигнала" className="mb-3 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-3 outline-none focus:border-cyanfx" />
          <label className="mb-3 block text-sm text-white/58">Уверенность: {draft.confidence}%</label>
          <input type="range" min="1" max="100" value={draft.confidence} onChange={(e) => setDraft({ ...draft, confidence: Number(e.target.value) })} className="mb-4 w-full accent-cyanfx" />
          <select value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value as Signal["status"] })} className="w-full rounded-lg border border-white/10 bg-panel px-3 py-3 outline-none focus:border-cyanfx">
            <option>Draft</option><option>Active</option><option>Archived</option>
          </select>
          <button className="mt-4 inline-flex items-center gap-2 rounded-lg bg-cyanfx px-4 py-3 font-semibold text-ink"><Plus size={18} /> Сохранить</button>
        </form>
        <div className="grid gap-4 md:grid-cols-2">
          {signals.map((signal) => (
            <article key={signal.id} className="glass rounded-lg p-5 transition hover:-translate-y-1 hover:shadow-neon">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-white/48">{signal.status}</p>
                  <h2 className="mt-1 text-2xl font-semibold">{signal.asset}</h2>
                </div>
                <span className="rounded-lg border border-cyanfx/30 px-3 py-1 text-cyanfx">{signal.confidence}%</span>
              </div>
              <p className="mt-4 min-h-12 text-white/65">{signal.title}</p>
              <div className="mt-5 flex gap-2">
                <button onClick={() => { setDraft(signal); setEditing(true); }} className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm"><Pencil size={16} /> Edit</button>
                <button onClick={() => updateSignal({ ...signal, status: "Archived" })} className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm"><Archive size={16} /> Archive</button>
                <button onClick={() => deleteSignal(signal.id)} className="rounded-lg border border-pinkfx/30 px-3 py-2 text-pinkfx"><Trash2 size={16} /></button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
