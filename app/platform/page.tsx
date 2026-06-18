import { Database, Layers3, LockKeyhole, Workflow } from "lucide-react";
import { PublicFooter } from "@/components/PublicFooter";
import { PublicNav } from "@/components/PublicNav";

export default function PlatformPage() {
  const items = [
    [Database, "Mock API layer", "Данные вынесены отдельно и готовы к замене на Firebase, Supabase или публичный API."],
    [Workflow, "SPA workflows", "Админка имитирует реальные рабочие сценарии: вход, CRUD, отчеты и настройки."],
    [Layers3, "Компонентный UI", "Секции собраны из переиспользуемых компонентов с адаптивной версткой."],
    [LockKeyhole, "Demo auth", "Авторизация работает как учебная имитация с хранением состояния в Zustand."]
  ];

  return (
    <>
      <PublicNav />
      <main className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="text-sm uppercase tracking-[.32em] text-pinkfx">Platform</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold md:text-6xl">Аналитический продукт с публичной витриной и рабочим кабинетом</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/66">
          NeonLedger показывает, как может выглядеть современный frontend-сервис для криптоаналитики: не просто страницы, а цельная система с визуальным языком.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {items.map(([Icon, title, text]) => {
            const IconComponent = Icon as typeof Database;
            return (
              <article key={String(title)} className="glass rounded-lg p-6">
                <IconComponent className="text-cyanfx" />
                <h2 className="mt-5 text-2xl font-semibold">{String(title)}</h2>
                <p className="mt-3 leading-7 text-white/62">{String(text)}</p>
              </article>
            );
          })}
        </div>
      </main>
      <PublicFooter />
    </>
  );
}
