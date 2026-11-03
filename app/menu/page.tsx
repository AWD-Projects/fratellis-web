import type { Metadata } from "next";
import Image from "next/image";
import { MENU } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Menú",
  description: "Menú de Fratelli's Helados.",
  // Página de uso en evento: no debe aparecer en buscadores
  robots: { index: false, follow: false },
  alternates: { canonical: "/menu" },
};

export const dynamic = "force-static";

const rise = (delay: number) => ({ "--d": `${delay}s` }) as React.CSSProperties;

export default function MenuPage() {
  let order = 0;

  return (
    <main className="grain relative min-h-[100svh] overflow-hidden bg-graphite-900 text-white">
      {/* Cintas doradas: eco del remolino del logo */}
      <svg
        aria-hidden
        viewBox="0 0 1440 1200"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        fill="none"
        stroke="#B4945C"
        strokeLinecap="round"
      >
        <path
          className="menu-draw"
          pathLength={1}
          d="M -60 190 C 150 70 380 60 560 160 C 740 260 820 380 1000 440 C 1180 500 1330 380 1500 260"
          strokeWidth={2}
          opacity={0.4}
        />
        <path
          className="menu-draw"
          pathLength={1}
          style={{ animationDelay: "0.3s" }}
          d="M -60 228 C 150 108 384 98 562 198 C 740 298 822 420 1002 480 C 1182 540 1334 420 1500 300"
          strokeWidth={1}
          opacity={0.24}
        />
        <path
          className="menu-draw"
          pathLength={1}
          style={{ animationDelay: "0.5s" }}
          d="M 1500 920 C 1340 1020 1190 1140 990 1140 C 780 1140 650 1000 470 1000 C 310 1000 210 1110 128 1140 C 46 1170 -6 1116 44 1076 C 84 1046 136 1086 104 1120"
          strokeWidth={2.5}
          opacity={0.38}
        />
        <path
          className="menu-draw"
          pathLength={1}
          style={{ animationDelay: "0.8s" }}
          d="M 1500 964 C 1350 1064 1204 1180 992 1180 C 770 1180 640 1040 470 1040 C 320 1040 224 1146 140 1180"
          strokeWidth={1.2}
          opacity={0.3}
        />
      </svg>

      <div className="wrap relative z-10 pb-24 pt-14 sm:pt-20 md:pb-32 md:pt-24">
        <header className="flex flex-col items-center text-center">
          <div className="menu-rise relative h-32 w-32 sm:h-40 sm:w-40" style={rise(0.05)}>
            <Image
              src="/images/brand/logo.png"
              alt="Fratelli's, fuente de sodas y helados"
              fill
              priority
              sizes="160px"
              className="object-contain"
            />
          </div>
          <h1
            className="display menu-rise mt-8 text-[clamp(4.25rem,14vw,9rem)]"
            style={rise(0.2)}
          >
            Menú
          </h1>
          <span
            aria-hidden
            className="menu-rise mt-6 block h-px w-24 bg-brand-primary"
            style={rise(0.35)}
          />
        </header>

        <div className="mx-auto mt-16 grid max-w-5xl gap-16 md:mt-24 md:grid-cols-2 md:gap-x-20 md:gap-y-0">
          {MENU.map((section) => (
            <section key={section.title} aria-labelledby={`menu-${section.title}`}>
              <div className="menu-rise flex items-center gap-5" style={rise(0.45 + order++ * 0.05)}>
                <h2
                  id={`menu-${section.title}`}
                  className="eyebrow whitespace-nowrap text-[0.85rem] text-brand-primary sm:text-sm"
                >
                  {section.title}
                </h2>
                <span aria-hidden className="h-px flex-1 bg-brand-primary/50" />
              </div>

              <ul className="mt-2">
                {section.items.map((item) => (
                  <li
                    key={item.name}
                    className="menu-rise flex items-center gap-5 border-b border-white/[0.12] py-5 sm:py-6"
                    style={rise(0.55 + order++ * 0.09)}
                  >
                    <span
                      aria-hidden
                      className="h-3.5 w-3.5 shrink-0 rounded-full ring-1 ring-white/25"
                      style={{ backgroundColor: item.tint }}
                    />
                    <span className="text-[1.6rem] font-extralight leading-tight tracking-tight sm:text-[2rem]">
                      {item.name}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
