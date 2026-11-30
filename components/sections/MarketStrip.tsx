"use client";

const markets = [
  {
    symbol: "XAU/USD",
    name: "GOLD",
    price: "2,653.40",
    change: "+0.84%",
    positive: true,
    points: "0,42 12,38 24,45 36,28 48,32 60,18 72,25 84,12 96,20 108,7 120,13",
  },
  {
    symbol: "BTC/USD",
    name: "BITCOIN",
    price: "96,420.80",
    change: "+2.16%",
    positive: true,
    points: "0,42 12,36 24,40 36,22 48,30 60,16 72,22 84,9 96,18 108,6 120,12",
  },
  {
    symbol: "EUR/USD",
    name: "EURO / USD",
    price: "1.08426",
    change: "-0.12%",
    positive: false,
    points:
      "0,12 12,17 24,10 36,24 48,18 60,32 72,24 84,38 96,29 108,42 120,35",
  },
  {
    symbol: "NAS100",
    name: "NASDAQ 100",
    price: "21,843.20",
    change: "+1.32%",
    positive: true,
    points: "0,40 12,34 24,37 36,22 48,30 60,14 72,20 84,11 96,16 108,5 120,10",
  },
];

function Sparkline({
  points,
  positive,
}: {
  points: string;
  positive: boolean;
}) {
  const stroke = positive ? "#d4a437" : "#c47870";

  return (
    <svg
      viewBox="0 0 120 50"
      className="h-12 w-full overflow-visible"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`market-fill-${positive}`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor={stroke} stopOpacity="0.20" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>

      <polygon
        points={`0,50 ${points} 120,50`}
        fill={`url(#market-fill-${positive})`}
      />

      <polyline
        points={points}
        stroke={stroke}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="market-chart-line"
      />
    </svg>
  );
}

export default function MarketStrip() {
  return (
    <section className="relative z-10 px-6 pb-20">
      <div className="container-premium">
        {/* Section heading */}
        <div className="mb-7 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-40" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
            </span>

            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold sm:text-xs">
              Market watch
            </p>
          </div>

          <span className="font-mono text-[9px] tracking-[0.18em] text-muted sm:text-[10px]">
            DEMO DATA · UI PREVIEW
          </span>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {markets.map((market, index) => (
            <div
              key={market.symbol}
              className="market-card group relative overflow-hidden rounded-sm border border-white/[0.07] bg-white/[0.025] p-5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-gold/30 hover:bg-white/[0.045]"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              {/* Top highlight */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

              {/* Soft ambient light */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gold/[0.035] blur-3xl transition-all duration-500 group-hover:bg-gold/[0.09]" />

              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-mono text-sm tracking-wider text-text">
                      {market.symbol}
                    </p>
                    <p className="mt-1 text-[10px] tracking-[0.2em] text-muted">
                      {market.name}
                    </p>
                  </div>

                  <div
                    className={`rounded-sm border px-2 py-1 font-mono text-[10px] ${
                      market.positive
                        ? "border-gold/15 bg-gold/[0.06] text-gold"
                        : "border-red-400/10 bg-red-400/[0.05] text-red-300"
                    }`}
                  >
                    {market.change}
                  </div>
                </div>

                {/* Price */}
                <div className="mt-6 flex items-end justify-between gap-3">
                  <p className="font-mono text-xl tracking-tight text-text sm:text-2xl">
                    {market.price}
                  </p>
                </div>

                {/* Chart */}
                <div className="mt-4 opacity-75 transition-opacity duration-500 group-hover:opacity-100">
                  <Sparkline
                    points={market.points}
                    positive={market.positive}
                  />
                </div>

                {/* Footer */}
                <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-3">
                  <span className="font-mono text-[9px] tracking-[0.18em] text-muted">
                    PRICE MOVEMENT
                  </span>

                  <span
                    className={`font-mono text-[10px] ${
                      market.positive ? "text-gold/80" : "text-red-300/80"
                    }`}
                  >
                    {market.positive ? "▲" : "▼"} {market.change}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
