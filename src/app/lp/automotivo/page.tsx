import type { ReactNode } from "react";
import { Inter, Manrope } from "next/font/google";
import { site } from "@/config/site";
import { leadIntegrationReady } from "@/config/env";
import { pageMetadata } from "@/lib/seo";
import { LeadForm } from "@/components/LeadForm";
import { Logo } from "@/components/Logo";
import { LpFooter } from "@/components/LpFooter";
import { TestimonialCards } from "@/components/TestimonialCards";
import { TrackedLink } from "@/components/TrackedLink";
import { ArrowIcon, CheckIcon, cx } from "@/components/ui";
import { CountUp, StickyCta } from "./LpClient";

/**
 * LP de anúncio para o setor automotivo (modelo da proposta comercial da AEG, com identidade e números da DX).
 * Três blocos: topo com formulário, depoimentos, diferencial + solução. Fora do índice e do sitemap.
 */
const head = Manrope({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--lp-head", display: "swap" });
const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--lp-body", display: "swap" });

export const metadata = pageMetadata({
  title: "Marketing para lojas de veículos",
  description:
    "Marketing, tecnologia e comercial para lojas de carros, de quem vende mais de 100 carros por mês nas próprias lojas. Solicite seu diagnóstico com a Digital Xpert.",
  path: "/lp/automotivo",
  noindex: true,
});

const LOC = "lp_automotivo";
const H = "[font-family:var(--lp-head)]";

/** Destaque em degradê de cinza claro (texto, sem caixa). */
const Grad = ({ children }: { children: ReactNode }) => (
  <span className="bg-[linear-gradient(180deg,#ffffff_0%,#d4d4d4_55%,#8f8f8f_100%)] bg-clip-text text-transparent">{children}</span>
);

const Eyebrow = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={cx("text-[0.75rem] font-semibold uppercase leading-5 tracking-[0.22em] text-[#a3a3a3]", className)}>{children}</p>
);

function Cta({ children = "Solicite seu diagnóstico", label, className }: { children?: ReactNode; label: string; className?: string }) {
  return (
    <TrackedLink
      href="#diagnostico"
      trackLabel={label}
      trackLocation={LOC}
      className={cx(
        "pressable group inline-flex min-h-14 items-center justify-center gap-3 rounded-[14px] bg-white px-6 text-center text-[0.8125rem] font-semibold uppercase tracking-[0.05em] text-black transition-colors hover:bg-[#e6e6e6] focus-visible:outline-offset-4 sm:px-7 sm:text-[0.9375rem] sm:tracking-[0.06em]",
        className,
      )}
    >
      {children}
      <ArrowIcon className="transition-transform duration-200 group-hover:translate-x-0.5" />
    </TrackedLink>
  );
}

const stats = [
  { value: 15, prefix: "+", unit: "anos", label: "No setor automotivo" },
  { value: 2, prefix: "", unit: "lojas", label: "Próprias de veículos" },
  { value: 100, prefix: "+", unit: "carros", label: "Vendidos por mês nas nossas operações" },
  { value: 120, prefix: "+", unit: "clientes", label: "Ativos na Digital Xpert" },
];

const pilares = [
  {
    t: "Marketing",
    lead: "Atraímos os clientes certos.",
    items: ["Meta Ads e Google Ads", "Campanhas de compra, venda e troca", "Criativos de alta conversão", "Estratégias para giro de estoque"],
  },
  {
    t: "Tecnologia",
    lead: "Transformamos contatos em oportunidades.",
    items: ["LAVIN.IA: atendimento 24 horas", "Qualificação automática", "Agendamento de visitas", "CRM integrado e follow-up"],
  },
  {
    t: "Comercial",
    lead: "Aproveitamos melhor cada oportunidade.",
    items: ["Análise de indicadores", "Estruturação de processos", "Acompanhamento dos agendamentos", "Identificação de gargalos"],
  },
];

const fluxo = ["Anúncios", "Leads", "Atendimento", "Qualificação", "Agendamento", "Visitas", "Vendas"];

export default function LpAutomotivo() {
  return (
    <div className={cx(head.variable, body.variable, "surface-dark bg-[#090909] text-white [font-family:var(--lp-body)]")}>
      {/* 01 · Topo com formulário */}
      <section id="lp-topo" className="relative isolate overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_85%_15%,rgb(255_255_255/0.09),transparent_60%),radial-gradient(40%_50%_at_0%_100%,rgb(255_255_255/0.05),transparent_70%)]" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex h-20 items-center">
            <p className="text-[1.35rem]">
              <Logo />
              <span className="sr-only">{site.name}</span>
            </p>
          </div>

          <div className="grid items-start gap-10 pb-16 pt-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:pb-24 lg:pt-12">
            <div className="lg:pt-6">
              <Eyebrow className="hero-rise">Marketing especializado no setor automotivo</Eyebrow>
              <h1
                className={cx(H, "hero-rise mt-6 text-[clamp(2.4rem,1.3rem+4.2vw,4.5rem)] font-extrabold leading-[1.04] tracking-[-0.035em]")}
                style={{ ["--d" as string]: "60ms" }}
              >
                Ajudamos sua loja de carros a <Grad>vender mais</Grad> todos os meses.
              </h1>
              <p className="hero-rise mt-7 max-w-[36rem] text-[1.0625rem] leading-[1.65] text-[#a3a3a3] sm:text-[1.125rem]" style={{ ["--d" as string]: "140ms" }}>
                Colocamos à sua disposição a mesma estrutura de marketing, tecnologia e vendas que utilizamos para comercializar{" "}
                <strong className="font-semibold text-white">mais de 100 carros por mês</strong> nas nossas próprias lojas.
              </p>

              <ul className="hero-rise mt-10 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-white/10 pt-8 sm:grid-cols-4" style={{ ["--d" as string]: "220ms" }}>
                {stats.map((s) => (
                  <li key={s.unit}>
                    <p className={cx(H, "text-[2.25rem] font-extrabold leading-none tracking-[-0.04em] sm:text-[2.5rem]")}>
                      <Grad>
                        <CountUp value={s.value} prefix={s.prefix} />
                      </Grad>
                    </p>
                    <p className="mt-2 text-[0.8125rem] font-semibold uppercase tracking-[0.08em]">{s.unit}</p>
                    <p className="mt-0.5 text-[0.8125rem] leading-5 text-[#a3a3a3]">{s.label}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div id="diagnostico" className="hero-rise scroll-mt-6 rounded-[28px] border border-white/10 bg-[#171717]/95 p-6 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)] backdrop-blur sm:p-8" style={{ ["--d" as string]: "160ms" }}>
              <h2 className={cx(H, "text-[1.5rem] font-bold tracking-[-0.02em]")}>Solicite seu diagnóstico</h2>
              <p className="mb-6 mt-2 text-sm leading-5 text-[#a3a3a3]">Converse com um especialista que vive o mercado automotivo na prática.</p>
              <LeadForm integrationReady={leadIntegrationReady} location={LOC} />
            </div>
          </div>
        </div>
      </section>

      {/* 02 · Depoimentos */}
      <section aria-labelledby="cases-title" className="border-y border-white/10 bg-[#171717] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <Eyebrow>Cases e resultados</Eyebrow>
              <h2 id="cases-title" className={cx(H, "mt-5 text-[clamp(2rem,1.2rem+2.8vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em]")}>
                Negócios reais. Estratégias reais. <Grad>Resultados reais.</Grad>
              </h2>
              <p className="mt-5 text-[1.0625rem] leading-[1.7] text-[#a3a3a3]">Os números são contados pelos próprios clientes nos relatos em vídeo.</p>
            </div>
            <Cta label="cases" className="w-full sm:w-auto">Quero evoluir minha operação</Cta>
          </div>
          <TestimonialCards />
        </div>
      </section>

      {/* 03 · Diferencial + solução */}
      <section aria-labelledby="diferencial-title" className="py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
            <div className="reveal">
              <Eyebrow>Nosso maior diferencial</Eyebrow>
              <h2 id="diferencial-title" className={cx(H, "mt-5 text-[clamp(2rem,1.2rem+2.8vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em]")}>
                Antes de fazer marketing para lojas de carros, nós <Grad>vivemos o mercado automotivo.</Grad>
              </h2>
            </div>
            <div className="reveal space-y-4 text-[1.0625rem] leading-[1.7] text-[#a3a3a3] lg:pt-10">
              <p>
                São mais de 15 anos no setor, duas lojas próprias, a <strong className="font-semibold text-white">Repassei Veículos</strong> em Balneário Camboriú (SC) e
                Santa Cruz do Sul (RS), e mais de 100 carros comercializados por mês.
              </p>
              <p>
                Conhecemos os desafios de captar veículos, girar estoque, negociar, atender clientes, gerenciar vendedores e bater metas, porque fazemos isso todos os dias. O
                que aplicamos na nossa loja, aplicamos na sua.
              </p>
            </div>
          </div>

          <ul className="mt-16 grid gap-4 lg:grid-cols-3">
            {pilares.map((p, i) => (
              <li key={p.t} className="reveal rounded-[24px] border border-white/10 bg-[#171717] p-7 sm:p-8" style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                <h3 className={cx(H, "text-[1.5rem] font-extrabold uppercase tracking-[-0.01em]")}>
                  <Grad>{p.t}</Grad>
                </h3>
                <p className="mt-3 text-[1.0625rem] font-semibold">{p.lead}</p>
                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-6 text-[0.95rem]">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-3">
                      <CheckIcon className="mt-0.5 size-5 shrink-0 text-white" />
                      {it}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          <ol className="reveal mt-6 flex flex-col items-stretch gap-2 rounded-[24px] border border-white/10 p-5 sm:p-6 lg:flex-row lg:items-center">
            {fluxo.map((f, i) => (
              <li key={f} className="flex flex-col items-center gap-2 lg:flex-1 lg:flex-row">
                <span
                  className={cx(
                    "flex min-h-12 w-full items-center justify-center rounded-[12px] px-3 text-center text-[0.8125rem] font-semibold uppercase tracking-[0.08em]",
                    i === fluxo.length - 1 ? "bg-[linear-gradient(180deg,#ffffff,#cfcfcf)] text-black" : "border border-white/15 bg-[#171717]",
                  )}
                >
                  {f}
                </span>
                {i < fluxo.length - 1 ? (
                  <svg aria-hidden viewBox="0 0 16 16" className="size-4 shrink-0 rotate-90 text-[#a3a3a3] lg:rotate-0" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                ) : null}
              </li>
            ))}
          </ol>

          <div className="mt-14 text-center">
            <Cta label="final" className="w-full sm:w-auto" />
          </div>
        </div>
      </section>

      <StickyCta label="Solicite seu diagnóstico" location={LOC} />
      <LpFooter />
    </div>
  );
}
