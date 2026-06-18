"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { PublicFooter } from "@/components/PublicFooter";
import { PublicNav } from "@/components/PublicNav";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PublicNav />
      <main className="relative z-10 mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="text-sm uppercase tracking-[.32em] text-limefx">Contact</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-6xl">Запросить демо аналитики</h1>
          <p className="mt-6 leading-8 text-white/66">Форма обратной связи имитирует отправку заявки и показывает успешное состояние без собственного backend.</p>
        </div>
        <form onSubmit={(event) => { event.preventDefault(); setSent(true); }} className="glass rounded-lg p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <input required placeholder="Имя" className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-cyanfx" />
            <input required type="email" placeholder="Email" className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-cyanfx" />
          </div>
          <select className="mt-4 w-full rounded-lg border border-white/10 bg-panel px-4 py-3 outline-none focus:border-cyanfx">
            <option>Инвестор</option>
            <option>Исследователь</option>
            <option>Студент</option>
          </select>
          <textarea required placeholder="Что хотите анализировать?" rows={5} className="mt-4 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-cyanfx" />
          <button className="mt-5 inline-flex items-center gap-2 rounded-lg bg-cyanfx px-5 py-3 font-semibold text-ink transition hover:bg-limefx">
            Отправить <Send size={18} />
          </button>
          {sent && <p className="mt-4 rounded-lg border border-limefx/30 bg-limefx/10 px-4 py-3 text-sm text-limefx">Заявка принята. В демо-режиме данные не отправляются на сервер.</p>}
        </form>
      </main>
      <PublicFooter />
    </>
  );
}
