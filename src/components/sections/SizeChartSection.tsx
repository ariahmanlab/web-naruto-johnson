import { SIZE_CHART_SNEAKER, SIZE_CHART_SANDAL } from "@/lib/utils";
import ScrollReveal from "@/components/ScrollReveal";

export default function SizeChartSection() {
  return (
    <section className="bg-bg-card py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="inline-block border border-accent-red text-accent-red text-xs font-bold uppercase tracking-[3px] px-4 py-1.5 rounded mb-4">
              SIZE GUIDE
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-text-primary tracking-[2px]">
              SIZE CHART
            </h2>
            <p className="text-text-secondary mt-3 text-base">
              Pastikan ukuran kamu sebelum order.
            </p>
          </div>
        </ScrollReveal>

        {/* Sneaker Size Chart */}
        <ScrollReveal delay={100}>
          <div className="mb-10">
            <h3 className="font-display text-xl text-text-primary tracking-wider mb-4 text-center">
              SNEAKERS
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {SIZE_CHART_SNEAKER.map(({ size, cm }) => (
                <div
                  key={size}
                  className="bg-bg-elevated border border-border rounded-xl p-4 text-center hover:border-accent-red/30 transition-colors"
                >
                  <p className="font-display text-2xl text-text-primary">{size}</p>
                  <p className="text-text-secondary text-sm mt-1">{cm} cm</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Sandal Size Chart */}
        <ScrollReveal delay={200}>
          <div className="mb-8">
            <h3 className="font-display text-xl text-text-primary tracking-wider mb-4 text-center">
              SANDAL
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {SIZE_CHART_SANDAL.map(({ size, cm }) => (
                <div
                  key={size}
                  className="bg-bg-elevated border border-border rounded-xl p-4 text-center hover:border-accent-red/30 transition-colors"
                >
                  <p className="font-display text-2xl text-text-primary">{size}</p>
                  <p className="text-text-secondary text-sm mt-1">{cm} cm</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <p className="text-text-muted text-xs text-center">
            Ukur panjang kaki dari tumit ke ujung jari terpanjang. Jika ragu antara 2 ukuran, pilih yang lebih besar.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
