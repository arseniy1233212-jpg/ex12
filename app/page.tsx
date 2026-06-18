import Link from "next/link";
import { ArrowRight, Cpu, LineChart, Radar } from "lucide-react";
import { PublicFooter } from "@/components/PublicFooter";
import { PublicNav, TrustBar } from "@/components/PublicNav";
import { ChartPanel } from "@/components/ChartPanel";

export default function HomePage() {
  return (
    <>
      <PublicNav />
      <main className="relative z-10">
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-10 pt-16 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:pt-24">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[.34em] text-cyanfx">Crypto intelligence OS</p>
            <h1 className="glow-text text-5xl font-semibold leading-tight md:text-7xl">NeonLedger</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/68">
              Веб-сервис аналитики криптовалют для мониторинга рынка, скоринга сигналов, отчетов и управления исследовательской панелью.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/admin" className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyanfx px-5 py-3 font-semibold text-ink transition hover:bg-limefx">
                Открыть демо <ArrowRight size={18} />
              </Link>
              <Link href="/platform" className="inline-flex items-center justify-center rounded-lg border border-white/15 px-5 py-3 text-white/80 transition hover:border-pinkfx/50 hover:text-white">
                Узнать о сервисе
              </Link>
            </div>
          </div>
          <div className="glass rounded-lg p-4 shadow-neon">
            <div className="mb-4 grid grid-cols-3 gap-3">
              {[
                ["24h volume", "$183B"],
                ["Risk index", "42/100"],
                ["Signals", "17 live"]
              ].map(([label, value]) => (
                <div className="rounded-lg border border-white/10 bg-white/5 p-3" key={label}>
                  <p className="text-xs text-white/44">{label}</p>
                  <p className="mt-2 font-semibold">{value}</p>
                </div>
              ))}
            </div>
            <ChartPanel />
          </div>
        </section>
        <TrustBar />
        <section className="mx-auto grid max-w-7xl gap-4 px-4 py-14 sm:px-6 md:grid-cols-3">
          {[
            [Radar, "Signal Radar", "Система помогает находить активы с необычным ростом объема, волатильности и внимания."],
            [LineChart, "Portfolio Lens", "Удобные графики и карточки показывают состояние рынка без перегрузки интерфейса."],
            [Cpu, "Research Desk", "Админка хранит активы, сигналы и отчеты в едином рабочем пространстве."]
          ].map(([Icon, title, text]) => {
            const IconComponent = Icon as typeof Radar;
            return (
              <article key={String(title)} className="glass rounded-lg p-6 transition hover:-translate-y-1 hover:shadow-neon">
                <IconComponent className="mb-5 text-cyanfx" />
                <h2 className="text-xl font-semibold">{String(title)}</h2>
                <p className="mt-3 leading-7 text-white/62">{String(text)}</p>
              </article>
            );
          })}
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
