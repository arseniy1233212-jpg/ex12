import Link from "next/link";
import { BarChart3, Menu, ShieldCheck } from "lucide-react";

export function PublicNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-ink/72 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3 font-semibold">
          <span className="grid h-10 w-10 place-items-center rounded-lg border border-cyanfx/40 bg-cyanfx/10 text-cyanfx shadow-neon">
            <BarChart3 size={21} />
          </span>
          <span className="text-lg tracking-wide">NeonLedger</span>
        </Link>
        <div className="hidden items-center gap-7 text-sm text-white/72 md:flex">
          <Link className="transition hover:text-cyanfx" href="/platform">Сервис</Link>
          <Link className="transition hover:text-cyanfx" href="/markets">Рынки</Link>
          <Link className="transition hover:text-cyanfx" href="/contact">Контакты</Link>
          <Link className="rounded-lg border border-white/15 px-4 py-2 transition hover:border-cyanfx/70 hover:text-cyanfx" href="/admin">
            Админка
          </Link>
        </div>
        <Link className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 md:hidden" href="/admin" aria-label="Открыть админку">
          <Menu size={20} />
        </Link>
      </nav>
    </header>
  );
}

export function TrustBar() {
  return (
    <div className="mx-auto grid max-w-7xl gap-3 px-4 py-6 sm:px-6 md:grid-cols-3">
      {["Realtime market heat", "AI signal scoring", "Portfolio risk lens"].map((item) => (
        <div key={item} className="glass flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-white/74">
          <ShieldCheck className="text-limefx" size={18} />
          {item}
        </div>
      ))}
    </div>
  );
}
