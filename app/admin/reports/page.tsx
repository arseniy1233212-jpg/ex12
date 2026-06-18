"use client";

import { AdminShell } from "@/components/AdminShell";
import { useAppStore } from "@/lib/store";
import { Report } from "@/lib/types";
import { FilePlus2, Trash2 } from "lucide-react";
import { FormEvent, useState } from "react";

export default function ReportsPage() {
  const { reports, addReport, deleteReport } = useAppStore();
  const [title, setTitle] = useState("");
  const [audience, setAudience] = useState("Private investors");

  function save(event: FormEvent) {
    event.preventDefault();
    const report: Report = { id: crypto.randomUUID(), title, audience, date: new Date().toISOString().slice(0, 10) };
    addReport(report);
    setTitle("");
  }

  return (
    <AdminShell>
      <p className="text-sm uppercase tracking-[.32em] text-limefx">Reports</p>
      <h1 className="mt-3 text-3xl font-semibold md:text-5xl">Исследовательские отчеты</h1>
      <form onSubmit={save} className="glass mt-6 grid gap-3 rounded-lg p-5 md:grid-cols-[1fr_240px_auto]">
        <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Название отчета" className="rounded-lg border border-white/10 bg-white/5 px-3 py-3 outline-none focus:border-cyanfx" />
        <select value={audience} onChange={(e) => setAudience(e.target.value)} className="rounded-lg border border-white/10 bg-panel px-3 py-3 outline-none focus:border-cyanfx">
          <option>Private investors</option><option>Portfolio teams</option><option>Research desk</option>
        </select>
        <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyanfx px-4 py-3 font-semibold text-ink"><FilePlus2 size={18} /> Добавить</button>
      </form>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {reports.map((report) => (
          <article key={report.id} className="glass rounded-lg p-5">
            <p className="text-sm text-white/48">{report.date}</p>
            <h2 className="mt-3 text-xl font-semibold">{report.title}</h2>
            <p className="mt-3 text-white/58">{report.audience}</p>
            <button onClick={() => deleteReport(report.id)} className="mt-5 inline-flex items-center gap-2 rounded-lg border border-pinkfx/30 px-3 py-2 text-sm text-pinkfx"><Trash2 size={16} /> Удалить</button>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}
