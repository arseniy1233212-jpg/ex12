"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BarChart3, Bell, FileText, Gauge, LayoutDashboard, LogOut, Moon, RadioTower, Settings, WalletCards } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { ReactNode, useEffect } from "react";
import clsx from "clsx";

const nav = [
  { href: "/admin/dashboard", label: "Дашборд", icon: LayoutDashboard },
  { href: "/admin/assets", label: "Активы", icon: WalletCards },
  { href: "/admin/signals", label: "Сигналы", icon: RadioTower },
  { href: "/admin/reports", label: "Отчеты", icon: FileText },
  { href: "/admin/settings", label: "Настройки", icon: Settings }
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthed, logout, toast, theme, toggleTheme } = useAppStore();

  useEffect(() => {
    if (!isAuthed && pathname !== "/admin") router.replace("/admin");
  }, [isAuthed, pathname, router]);

  return (
    <div className={clsx("relative z-10 min-h-screen", theme === "darker" && "bg-black/40")}>
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-72 border-r border-white/10 bg-ink/82 p-4 backdrop-blur-xl lg:block">
        <Link href="/admin/dashboard" className="mb-8 flex items-center gap-3 px-2">
          <span className="grid h-11 w-11 place-items-center rounded-lg border border-cyanfx/40 bg-cyanfx/10 text-cyanfx shadow-neon"><BarChart3 /></span>
          <div>
            <p className="font-semibold">NeonLedger</p>
            <p className="text-xs text-white/44">Admin Control</p>
          </div>
        </Link>
        <nav className="space-y-2">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={clsx("flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition", active ? "bg-cyanfx/14 text-cyanfx" : "text-white/65 hover:bg-white/6 hover:text-white")}>
                <Icon size={19} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className="lg:pl-72">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-ink/70 px-4 py-3 backdrop-blur-xl sm:px-6">
          <div className="flex gap-2 overflow-x-auto lg:hidden">
            {nav.map((item) => {
              const Icon = item.icon;
              return <Link key={item.href} href={item.href} className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10"><Icon size={18} /></Link>;
            })}
          </div>
          <div className="hidden items-center gap-2 text-sm text-white/54 lg:flex"><Gauge size={18} /> Mission control онлайн</div>
          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 transition hover:border-cyanfx/50" aria-label="Переключить тему"><Moon size={18} /></button>
            <button className="grid h-10 w-10 place-items-center rounded-lg border border-white/10" aria-label="Уведомления"><Bell size={18} /></button>
            <button onClick={logout} className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 transition hover:border-pinkfx/50" aria-label="Выйти"><LogOut size={18} /></button>
          </div>
        </div>
        <div className="p-4 sm:p-6">{children}</div>
      </main>
      {toast && <div className="fixed bottom-5 right-5 z-50 rounded-lg border border-cyanfx/30 bg-panel px-4 py-3 text-sm shadow-neon">{toast}</div>}
    </div>
  );
}
