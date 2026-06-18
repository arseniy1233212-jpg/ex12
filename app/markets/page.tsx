import { MarketTicker } from "@/components/MarketTicker";
import { PublicFooter } from "@/components/PublicFooter";
import { PublicNav } from "@/components/PublicNav";

export default function MarketsPage() {
  return (
    <>
      <PublicNav />
      <main className="relative z-10">
        <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
          <p className="text-sm uppercase tracking-[.32em] text-cyanfx">Markets</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-6xl">Каталог криптоактивов</h1>
          <p className="mt-5 max-w-3xl leading-8 text-white/66">Реaltime-поиск, фильтрация по риску и hover-эффекты демонстрируют интерактивную публичную часть сервиса.</p>
        </section>
        <MarketTicker />
      </main>
      <PublicFooter />
    </>
  );
}
