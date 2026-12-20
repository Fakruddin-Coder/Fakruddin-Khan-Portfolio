import { MARQUEE_ITEMS } from '../data/portfolioData'

export default function MarqueeTicker() {
  const rowOne = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]
  const rowTwoItems = [...MARQUEE_ITEMS].reverse()
  const rowTwo = [...rowTwoItems, ...rowTwoItems]

  return (
    <section
      aria-label="Core capabilities ticker"
      className="marquee-wrapper relative w-full overflow-hidden border-y border-[#064E3B]/10 dark:border-emerald-400/14 bg-white/75 dark:bg-[#101815]/80 py-6 sm:py-8 backdrop-blur-md space-y-2.5 sm:space-y-3.5"
    >
      {/* Subtle side fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-32 bg-gradient-to-r from-[#F4F9F6] dark:from-[#0D1311] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-32 bg-gradient-to-l from-[#F4F9F6] dark:from-[#0D1311] to-transparent"
      />

      {/* Row 1: Right-to-left (Bold upright editorial serif) */}
      <div className="overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12">
          {rowOne.map((item, idx) => (
            <div
              key={`r1-${item}-${idx}`}
              className="flex items-center gap-8 sm:gap-12 whitespace-nowrap"
            >
              <span className="font-editorial text-[26px] sm:text-[36px] lg:text-[42px] font-semibold tracking-[-0.02em] leading-[1.1] text-[#0B1914] dark:text-[#F1F8F5]">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full bg-[#059669] dark:bg-[#10B981] shadow-[0_0_10px_rgba(16,185,129,0.55)]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Left-to-right (Refined italic editorial serif) */}
      <div className="overflow-hidden">
        <div className="animate-marquee-reverse flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12">
          {rowTwo.map((item, idx) => (
            <div
              key={`r2-${item}-${idx}`}
              className="flex items-center gap-8 sm:gap-12 whitespace-nowrap"
            >
              <span className="font-editorial italic text-[24px] sm:text-[34px] lg:text-[40px] font-normal tracking-[-0.015em] leading-[1.1] text-[#0B1914]/55 dark:text-[#A9BCB4]/65">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full bg-[#10B981]/80 dark:bg-[#10B981]/75"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
