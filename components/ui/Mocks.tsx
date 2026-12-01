// Illustrative mock visuals. Every one is clearly marked SAMPLE and is only shown
// until a real image file is added at the matching /public/images/... path.

function Sample() {
  return (
    <>
      <span className="absolute right-[4cqw] top-[4cqw] z-10 border border-gold/40 bg-bg/60 px-[2cqw] py-[0.8cqw] text-[2.3cqw] tracking-[0.3em] text-gold">
        SAMPLE
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 grid place-items-center"
      >
        <span className="-rotate-[18deg] whitespace-nowrap text-[7cqw] font-semibold tracking-[0.2em] text-white/[0.045]">
          SAMPLE · NOT REAL DATA
        </span>
      </span>
    </>
  );
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#0c0e0f]"
      style={{ containerType: "inline-size" }}
    >
      <div className="flex h-full flex-col" style={{ padding: "5cqw" }}>
        {children}
      </div>
      <Sample />
    </div>
  );
}

const Silhouette = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden
  >
    <circle cx="12" cy="9" r="4" />
    <path d="M4 22c0-5 3.5-8 8-8s8 3 8 8z" />
  </svg>
);

/* ── Proof screenshots ── */

export function MockPnl() {
  const rows = [
    { p: "XAU/USD", s: "Buy", v: "+$2,140.00", w: true },
    { p: "NAS100", s: "Sell", v: "+$1,860.00", w: true },
    { p: "EUR/USD", s: "Buy", v: "−$620.00", w: false },
    { p: "BTC/USD", s: "Buy", v: "+$3,480.00", w: true },
  ];
  return (
    <Frame>
      <p className="text-[2.6cqw] tracking-[0.3em] text-muted">
        CLOSED P&amp;L
      </p>
      <p className="mt-[2cqw] font-display text-[11cqw] leading-none text-champagne">
        +$6,860.00
      </p>
      <p className="mt-[1.5cqw] text-[2.8cqw] text-muted">
        Realised · sample period
      </p>
      <div className="mt-[4cqw] flex-1">
        {rows.map((r) => (
          <div
            key={r.p}
            className="flex items-center justify-between border-b border-white/10 py-[1.7cqw] text-[3cqw]"
          >
            <span className="w-[28cqw] text-ink">{r.p}</span>
            <span className="text-muted">{r.s}</span>
            <span
              className={`w-[26cqw] text-right ${r.w ? "text-gold" : "text-[#c47870]"}`}
            >
              {r.v}
            </span>
          </div>
        ))}
      </div>
      <svg
        viewBox="0 0 200 40"
        preserveAspectRatio="none"
        className="mt-[3cqw] h-[11cqw] w-full"
        fill="none"
      >
        <path
          d="M0 34 L20 30 L40 32 L60 22 L80 25 L100 14 L120 18 L140 8 L160 12 L200 3"
          stroke="#C6A15B"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </Frame>
  );
}

export function MockTrades() {
  const rows = [
    {
      t: "09:35",
      p: "XAU/USD",
      d: "BUY 0.50",
      r: "2,641.20 → 2,652.80",
      v: "+$580.00",
      w: true,
    },
    {
      t: "10:12",
      p: "NAS100",
      d: "SELL 1.00",
      r: "21,840 → 21,872",
      v: "−$320.00",
      w: false,
    },
    {
      t: "09:48",
      p: "EUR/USD",
      d: "BUY 1.00",
      r: "1.0842 → 1.0868",
      v: "+$260.00",
      w: true,
    },
    {
      t: "09:41",
      p: "BTC/USD",
      d: "BUY 0.10",
      r: "96,410 → 96,950",
      v: "+$540.00",
      w: true,
    },
  ];
  return (
    <Frame>
      <p className="text-[2.6cqw] tracking-[0.3em] text-muted">
        ORDER HISTORY · NY SESSION
      </p>
      <div className="mt-[4cqw] flex-1">
        {rows.map((r) => (
          <div key={r.t + r.p} className="border-b border-white/10 py-[2.4cqw]">
            <div className="flex items-center justify-between text-[3.2cqw]">
              <span className="text-ink">
                {r.p} <span className="text-muted">· {r.d}</span>
              </span>
              <span className={r.w ? "text-gold" : "text-[#c47870]"}>
                {r.v}
              </span>
            </div>
            <div className="mt-[0.8cqw] flex justify-between text-[2.5cqw] text-muted">
              <span>{r.t} NY</span>
              <span>{r.r}</span>
            </div>
          </div>
        ))}
      </div>
      <p className="text-[2.5cqw] tracking-[0.2em] text-muted">
        4 TRADES · 3 WINNERS · 1 STOP-OUT
      </p>
    </Frame>
  );
}

export function MockStatement() {
  return (
    <Frame>
      <p className="text-[2.6cqw] tracking-[0.3em] text-muted">
        ACCOUNT SUMMARY
      </p>
      <div className="mt-[3cqw] grid grid-cols-2 gap-[3cqw]">
        {[
          ["Balance", "$10,000.00"],
          ["Equity", "$11,265.00"],
          ["Free margin", "$9,840.00"],
          ["Open trades", "0"],
        ].map(([k, v]) => (
          <div key={k}>
            <p className="text-[2.4cqw] tracking-[0.2em] text-muted">
              {k.toUpperCase()}
            </p>
            <p className="mt-[0.6cqw] font-display text-[6cqw] leading-none text-ink">
              {v}
            </p>
          </div>
        ))}
      </div>
      <svg
        viewBox="0 0 200 80"
        preserveAspectRatio="none"
        className="mt-[4cqw] w-full flex-1"
        fill="none"
      >
        <defs>
          <linearGradient id="mockStmt" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#C6A15B" stopOpacity="0.3" />
            <stop offset="1" stopColor="#C6A15B" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 70 L25 62 L50 66 L75 50 L100 54 L125 36 L150 40 L175 22 L200 14 L200 80 L0 80 Z"
          fill="url(#mockStmt)"
        />
        <path
          d="M0 70 L25 62 L50 66 L75 50 L100 54 L125 36 L150 40 L175 22 L200 14"
          stroke="#C6A15B"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </Frame>
  );
}

/* ── Community tiles ── */

export function MockChat() {
  const msgs = [
    {
      me: false,
      t: "Gold is testing the 2,640 level into the New York open.",
      h: "09:12",
    },
    {
      me: false,
      t: "Setup posted. Entry, stop and target are in the pinned message.",
      h: "09:31",
    },
    { me: true, t: "Thanks, the risk plan really helps 🙏", h: "09:33" },
    {
      me: false,
      t: "Reminder: keep risk small and stick to the plan.",
      h: "09:40",
    },
  ];
  return (
    <Frame>
      <div className="flex items-center gap-[2.5cqw] border-b border-white/10 pb-[3cqw]">
        <span className="grid h-[8cqw] w-[8cqw] place-items-center rounded-full border border-gold/50 font-display text-[4cqw] text-champagne">
          W
        </span>
        <div>
          <p className="text-[3.2cqw] text-ink">Wall Street Telugu</p>
          <p className="text-[2.3cqw] text-muted">free community</p>
        </div>
      </div>
      <div className="mt-[3cqw] flex flex-1 flex-col justify-end gap-[2.2cqw]">
        {msgs.map((m) => (
          <div
            key={m.h}
            className={`max-w-[80%] px-[3cqw] py-[2cqw] text-[3cqw] leading-[1.35] ${m.me ? "self-end bg-gold/15 text-ink" : "self-start bg-white/[0.06] text-ink/90"}`}
          >
            {m.t}
            <span className="mt-[0.8cqw] block text-right text-[2cqw] text-muted">
              {m.h}
            </span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

const CANDLES = [
  [80, 72, 84, 68],
  [72, 76, 80, 70],
  [76, 66, 78, 62],
  [66, 60, 70, 56],
  [60, 64, 68, 58],
  [64, 52, 66, 48],
  [52, 46, 56, 42],
  [46, 50, 54, 44],
  [50, 40, 52, 36],
  [40, 34, 44, 30],
  [34, 38, 42, 32],
  [38, 28, 40, 24],
  [28, 22, 32, 18],
  [22, 26, 30, 20],
  [26, 16, 28, 12],
];

export function MockLive() {
  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#0b0d0e]"
      style={{ containerType: "inline-size" }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 50% at 70% 30%, rgba(198,161,91,0.22), transparent 70%)",
        }}
      />
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        {[25, 50, 75].map((y) => (
          <line
            key={y}
            x1="0"
            x2="100"
            y1={y}
            y2={y}
            stroke="rgba(255,255,255,0.05)"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {CANDLES.map(([o, c, h, l], i) => {
          const x = 6 + i * 6;
          const up = c < o;
          const col = up ? "#C6A15B" : "rgba(234,231,224,0.4)";
          return (
            <g key={i}>
              <line
                x1={x}
                x2={x}
                y1={h}
                y2={l}
                stroke={col}
                vectorEffect="non-scaling-stroke"
              />
              <rect
                x={x - 1.6}
                y={Math.min(o, c)}
                width="3.2"
                height={Math.max(Math.abs(o - c), 1.2)}
                fill={up ? "rgba(198,161,91,0.35)" : "rgba(234,231,224,0.12)"}
                stroke={col}
                vectorEffect="non-scaling-stroke"
              />
            </g>
          );
        })}
      </svg>
      <div className="absolute left-[5cqw] top-[5cqw] flex items-center gap-[2cqw] bg-bg/70 px-[3cqw] py-[1.6cqw] text-[3cqw] tracking-[0.25em] text-ink">
        <span className="relative flex h-[2.4cqw] w-[2.4cqw]">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c47870] opacity-70" />
          <span className="relative inline-flex h-[2.4cqw] w-[2.4cqw] rounded-full bg-[#c47870]" />
        </span>
        LIVE
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-bg to-transparent p-[5cqw] pt-[14cqw]">
        <p className="text-[2.6cqw] tracking-[0.3em] text-gold">
          NEW YORK SESSION
        </p>
        <p className="mt-[1cqw] font-display text-[6cqw] leading-none text-ink">
          Live trading
        </p>
      </div>
      <span className="absolute right-[4cqw] top-[4cqw] border border-gold/40 bg-bg/60 px-[2cqw] py-[0.8cqw] text-[2.3cqw] tracking-[0.3em] text-gold">
        SAMPLE
      </span>
    </div>
  );
}

const TINTS = [
  "#C6A15B",
  "#E1C786",
  "#8c7440",
  "#a98642",
  "#5a5446",
  "#3a372f",
];

export function MockMembers() {
  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#0c0e0f]"
      style={{ containerType: "inline-size" }}
    >
      <div className="absolute inset-0 grid grid-cols-5 content-center gap-[3cqw] p-[5cqw]">
        {Array.from({ length: 30 }).map((_, i) => (
          <span
            key={i}
            className="grid aspect-square place-items-center overflow-hidden rounded-full"
            style={{
              background: `linear-gradient(145deg, ${TINTS[(i * 7) % 6]}, #15130f)`,
              opacity: 0.45 + ((i * 5) % 6) * 0.1,
            }}
          >
            <Silhouette className="h-[70%] w-[70%] translate-y-[8%] text-bg/80" />
          </span>
        ))}
      </div>
      <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(60%_45%_at_50%_50%,rgba(8,9,9,0.92),rgba(8,9,9,0.35))] text-center">
        <div>
          <p className="font-display text-[15cqw] leading-none text-champagne">
            8,000+
          </p>
          <p className="mt-[2cqw] text-[2.8cqw] tracking-[0.35em] text-ink/80">
            TELEGRAM MEMBERS
          </p>
        </div>
      </div>
      <span className="absolute right-[4cqw] top-[4cqw] border border-gold/40 bg-bg/60 px-[2cqw] py-[0.8cqw] text-[2.3cqw] tracking-[0.3em] text-gold">
        SAMPLE
      </span>
    </div>
  );
}

const TOWERS = [34, 52, 40, 66, 46, 30, 58, 44, 72, 38, 50, 62, 36, 48];

export function MockSkyline() {
  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#0b0c0d]"
      style={{ containerType: "inline-size" }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 55% at 50% 100%, rgba(198,161,91,0.35), transparent 70%)",
        }}
      />
      <svg
        viewBox="0 0 100 125"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
      >
        {TOWERS.map((h, i) => (
          <rect
            key={i}
            x={i * 7.2 - 1}
            y={125 - h}
            width="6.6"
            height={h}
            fill="#0a0b0b"
            stroke="rgba(198,161,91,0.18)"
            strokeWidth="0.3"
          />
        ))}
        <path
          d="M60 125 L61.5 60 L62.6 40 L63.4 14 L64.2 40 L65.3 60 L66.8 125 Z"
          fill="#0a0b0b"
          stroke="rgba(198,161,91,0.5)"
          strokeWidth="0.3"
        />
        {Array.from({ length: 34 }).map((_, i) => (
          <rect
            key={i}
            x={3 + ((i * 17) % 94)}
            y={92 + ((i * 11) % 30)}
            width="0.7"
            height="1"
            fill="#E1C786"
            opacity={0.35 + ((i * 3) % 5) * 0.12}
          />
        ))}
      </svg>
      <p className="absolute bottom-[5cqw] left-[5cqw] z-10 text-[2.8cqw] tracking-[0.4em] text-champagne">
        DUBAI · UAE
      </p>
      <span className="absolute right-[4cqw] top-[4cqw] border border-gold/40 bg-bg/60 px-[2cqw] py-[0.8cqw] text-[2.3cqw] tracking-[0.3em] text-gold">
        SAMPLE
      </span>
    </div>
  );
}

/* ── Testimonial avatar ── */

export function Avatar({ i }: { i: number }) {
  const hues = ["#C6A15B", "#E1C786", "#8c7440", "#a98642"];
  return (
    <span
      className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full border border-gold/40"
      style={{ background: `linear-gradient(145deg, ${hues[i % 4]}, #1a1710)` }}
    >
      <Silhouette className="h-8 w-8 translate-y-1 text-bg/80" />
    </span>
  );
}
