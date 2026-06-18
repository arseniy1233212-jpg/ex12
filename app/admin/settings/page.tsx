"use client";

import { AdminShell } from "@/components/AdminShell";
import { useAppStore } from "@/lib/store";
import { BellRing, DatabaseZap, Moon, Shield } from "lucide-react";

export default function SettingsPage() {
  const { theme, toggleTheme, notify } = useAppStore();

  return (
    <AdminShell>
      <p className="text-sm uppercase tracking-[.32em] text-cyanfx">Settings</p>
      <h1 className="mt-3 text-3xl font-semibold md:text-5xl">Настройки панели</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <section className="glass rounded-lg p-5">
          <Moon className="text-cyanfx" />
          <h2 className="mt-4 text-xl font-semibold">Тема интерфейса</h2>
          <p className="mt-2 text-white/58">Текущее состояние хранится в Zustand persist: {theme}</p>
          <button onClick={toggleTheme} className="mt-5 rounded-lg bg-cyanfx px-4 py-3 font-semibold text-ink">Переключить тему</button>
        </section>
        <section className="glass rounded-lg p-5">
          <BellRing className="text-limefx" />
          <h2 className="mt-4 text-xl font-semibold">Уведомления</h2>
          <p className="mt-2 text-white/58">Toasts показывают системные события: вход, CRUD, обновления.</p>
          <button onClick={() => notify("Тестовое уведомление отправлено")} className="mt-5 rounded-lg border border-white/15 px-4 py-3">Проверить toast</button>
        </section>
        <section className="glass rounded-lg p-5">
          <DatabaseZap className="text-pinkfx" />
          <h2 className="mt-4 text-xl font-semibold">Источник данных</h2>
          <p className="mt-2 text-white/58">Сейчас используется локальный mock API слой. Его можно заменить на Supabase или публичный API.</p>
        </section>
        <section className="glass rounded-lg p-5">
          <Shield className="text-amberfx" />
          <h2 className="mt-4 text-xl font-semibold">Режим доступа</h2>
          <p className="mt-2 text-white/58">Авторизация имитируется на frontend, что подходит для учебного задания без backend.</p>
        </section>
      </div>
    </AdminShell>
  );
}
