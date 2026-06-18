import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative z-10 grid min-h-screen place-items-center px-4 text-center">
      <div className="glass max-w-xl rounded-lg p-8 shadow-neon">
        <p className="text-sm uppercase tracking-[.34em] text-pinkfx">404 signal lost</p>
        <h1 className="mt-4 text-5xl font-semibold">Страница вне орбиты</h1>
        <p className="mt-5 text-white/64">Маршрут не найден, но панель управления все еще на связи.</p>
        <Link href="/" className="mt-7 inline-flex rounded-lg bg-cyanfx px-5 py-3 font-semibold text-ink">На главную</Link>
      </div>
    </main>
  );
}
