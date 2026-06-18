import Link from "next/link";

export function PublicFooter() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-4 py-10 text-sm text-white/58 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p>NeonLedger, учебный frontend-проект аналитики криптовалют.</p>
        <div className="flex gap-5">
          <Link href="/platform" className="hover:text-cyanfx">Сервис</Link>
          <Link href="/markets" className="hover:text-cyanfx">Рынки</Link>
          <Link href="/admin" className="hover:text-cyanfx">Админка</Link>
        </div>
      </div>
    </footer>
  );
}
