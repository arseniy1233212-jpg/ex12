"use client";

import { AdminShell } from "@/components/AdminShell";
import { ChartPanel } from "@/components/ChartPanel";
import { useAppStore } from "@/lib/store";

export default function DashboardPage() {
  const { assets, signals, reports } = useAppStore();
  const gainers = assets.filter((asset) => asset.change24h > 0).length;

  return (
    <AdminShell>
      <section className="mb-6">
        <p className="text-sm uppercase tracking-[.32em] text-cyanfx">Dashboard</p>
        <h1 className="mt-3 text-3xl font-semibold md:text-5xl">Обзор крипторынка</h1>
      </section>
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Активы", assets.length],
          ["Сигналы", signals.length],
          ["Отчеты", reports.length],
          ["Растут 24ч", gainers]
        ].map(([label, value]) => (
          <article key={label} className="glass rounded-lg p-5">
            <p className="text-sm text-white/48">{label}</p>
            <p className="mt-3 text-3xl font-semibold">{value}</p>
          </article>
        ))}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_.6fr]">
        <ChartPanel />
        <div className="glass rounded-lg p-5">
          <h2 className="text-xl font-semibold">Последние сигналы</h2>
          <div className="mt-5 space-y-3">
            {signals.map((signal) => (
              <div key={signal.id} className="rounded-lg border border-white/10 bg-white/5 p-4">
                <div className="flex justify-between gap-3">
                  <p className="font-medium">{signal.asset}</p>
                  <p className="text-cyanfx">{signal.confidence}%</p>
                </div>
                <p className="mt-2 text-sm text-white/58">{signal.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
