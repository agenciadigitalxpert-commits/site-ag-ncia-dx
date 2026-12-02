import type { ReactNode } from "react";
import { Inter, Manrope } from "next/font/google";
import { site } from "@/config/site";
import { leadIntegrationReady, whatsappNumber } from "@/config/env";
import { pageMetadata } from "@/lib/seo";
import { FaqList } from "@/components/Faq";
import type { FAQ } from "@/content/types";
import { LeadForm } from "@/components/LeadForm";
import { Logo } from "@/components/Logo";
import { LpFooter } from "@/components/LpFooter";
import { TestimonialCards } from "@/components/TestimonialCards";
import { TrackedLink } from "@/components/TrackedLink";
import { ArrowIcon, CheckIcon, cx } from "@/components/ui";
import { CountUp, StickyCta } from "./LpClient";

/**
 * LP de anúncio para o setor automotivo (modelo da proposta comercial da AEG, com identidade e números da DX).
 * Blocos: topo com formulário, cases, diferencial + dores + Método Xpert. Fora do índice e do sitemap.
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

const dores = [
  "Investe em anúncios, mas os contatos não viram visitas na loja.",
  "Recebe muitos contatos sem perfil para comprar.",
  "O vendedor demora para responder e o cliente esfria.",
  "Tem carro parado no pátio e capital imobilizado.",
  "A agência entrega relatório, mas não entende a sua operação.",
];

/** Método Xpert: as 3 etapas do trabalho (os antigos pilares Marketing, Tecnologia e Comercial). */
const pilares = [
  {
    n: "01",
    t: "Geração de demanda",
    lead: "Atraímos os clientes certos.",
    items: ["Meta Ads e Google Ads", "Campanhas de compra, venda e troca", "Criativos de alta conversão", "Estratégias para giro de estoque"],
  },
  {
    n: "02",
    t: "Tecnologia e atendimento",
    lead: "Transformamos contatos em oportunidades.",
    items: ["LAVIN.IA: atendimento 24 horas", "Qualificação automática", "Agendamento de visitas", "CRM integrado e follow-up"],
  },
  {
    n: "03",
    t: "Performance comercial",
    lead: "Aproveitamos melhor cada oportunidade.",
    items: ["Análise de indicadores", "Estruturação de processos", "Acompanhamento dos agendamentos", "Identificação de gargalos"],
  },
];

/** Números dos relatos em vídeo (ditos pelos próprios clientes). */
const cases = [
  { client: "Vaapty Petrópolis", before: "3 a 7", after: "55", label: "carros vendidos no melhor mês" },
  { client: "Roberto, da Vaapty", before: "35", after: "130+", label: "carros vendidos por mês" },
  { client: "Vaapty Cachoeirinha", before: null, after: "1º mês", label: "meta da unidade atingida já no início" },
];

const faqs: FAQ[] = [
  { q: "Vocês atendem só o setor automotivo?", a: "Nossa principal especialização é o setor automotivo, com estratégias para intermediação, revendas, repasse, lojas de motos, oficinas, funilarias e estéticas automotivas." },
  { q: "Qual é o diferencial da Digital Xpert?", a: "Temos duas lojas próprias de veículos. As estratégias que usamos com os clientes são desenvolvidas e testadas nas nossas operações, que vendem mais de 100 carros por mês." },
  { q: "O que significa gerar visitas prontas para fechar negócio?", a: "Não paramos no lead. Os anúncios atraem o cliente, a LAVIN.IA atende e qualifica (interesse, troca, financiamento) e a visita é agendada. Sua equipe recebe o cliente pronto para negociar." },
  { q: "Preciso contratar todos os serviços?", a: "Não. A estrutura de cada loja é definida no diagnóstico, de acordo com o que a sua operação precisa." },
  { q: "Como funciona o diagnóstico?", a: "Você preenche o formulário, nosso time analisa o cenário da sua loja e conversa com você pelo WhatsApp para mostrar onde estão as oportunidades e o que vale ajustar primeiro." },
  { q: "Quanto preciso investir?", a: "Depende do escopo e dos objetivos da sua loja. O investimento em mídia é pago diretamente ao Google e ao Meta, separado dos honorários da agência. Falamos dos dois valores com clareza no diagnóstico." },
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
                Geramos visitas na sua loja, <Grad>prontas para fechar negócio.</Grad>
              </h1>
              <p className={cx(H, "hero-rise mt-5 text-[clamp(1.35rem,1rem+1.2vw,1.85rem)] font-semibold leading-snug tracking-[-0.02em] text-[#d4d4d4]")} style={{ ["--d" as string]: "100ms" }}>
                Geração de demanda e atendimento completos. O cliente chega até você pronto para negociar.
              </p>
              <p className="hero-rise mt-5 max-w-[36rem] text-[1.0625rem] leading-[1.65] text-[#a3a3a3] sm:text-[1.125rem]" style={{ ["--d" as string]: "140ms" }}>
                É a mesma estrutura que usamos para vender <strong className="font-semibold text-white">mais de 100 carros por mês</strong> nas nossas próprias lojas, agora à disposição da sua.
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
              <LeadForm integrationReady={leadIntegrationReady} location={LOC} whatsappRedirect={whatsappNumber} outOfProfileRedirect="/" />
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
          <ul className="mb-6 grid gap-3 sm:grid-cols-3">
            {cases.map((c, i) => (
              <li key={c.client} className="reveal rounded-[24px] border border-white/10 bg-[#090909] p-6 sm:p-7" style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                <p className="text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[#a3a3a3]">{c.client}</p>
                <div className="mt-5 flex items-end gap-4">
                  {c.before ? (
                    <>
                      <div>
                        <p className="text-[0.75rem] uppercase tracking-[0.12em] text-[#a3a3a3]">Antes</p>
                        <p className={cx(H, "text-[1.75rem] font-bold leading-none text-[#a3a3a3]")}>{c.before}</p>
                      </div>
                      <ArrowIcon className="mb-1.5 size-5 text-[#a3a3a3]" />
                    </>
                  ) : null}
                  <p className={cx(H, "text-[clamp(2.75rem,2rem+2.4vw,3.75rem)] font-extrabold leading-none tracking-[-0.04em]")}>
                    <Grad>{c.after}</Grad>
                  </p>
                </div>
                <p className="mt-3 text-[0.95rem] leading-snug text-[#d4d4d4]">{c.label}</p>
              </li>
            ))}
          </ul>
          <TestimonialCards />
          <p className="mt-4 text-xs leading-5 text-[#a3a3a3]">Resultados relatados pelos próprios clientes. Não representam garantia de desempenho futuro.</p>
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

          <div className="reveal mt-16 rounded-[24px] border border-white/10 bg-[#171717] p-6 sm:p-8">
            <p className={cx(H, "text-[1.25rem] font-bold tracking-[-0.01em]")}>Sua loja passa por isso?</p>
            <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {dores.map((d) => (
                <li key={d} className="flex gap-3 text-[0.95rem] leading-relaxed text-[#d4d4d4]">
                  <span aria-hidden className="mt-[0.6rem] h-px w-4 shrink-0 bg-[#a3a3a3]" />
                  {d}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-white/10 pt-5 text-[0.95rem] text-white">
              O problema nem sempre está na quantidade de leads. Muitas vezes, está na falta de uma estrutura que transforme esses leads em vendas.
            </p>
          </div>

          <div className="reveal mt-20 max-w-3xl">
            <Eyebrow>Método Xpert</Eyebrow>
            <h2 className={cx(H, "mt-5 text-[clamp(1.9rem,1.2rem+2.4vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em]")}>
              Da geração de demanda à <Grad>venda fechada.</Grad>
            </h2>
            <p className="mt-5 text-[1.0625rem] leading-[1.7] text-[#a3a3a3]">Marketing, tecnologia e comercial trabalhando juntos, em três etapas.</p>
          </div>

          <ul className="mt-10 grid gap-4 lg:grid-cols-3">
            {pilares.map((p, i) => (
              <li key={p.t} className="reveal rounded-[24px] border border-white/10 bg-[#171717] p-7 sm:p-8" style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                <p className={cx(H, "text-[2.25rem] font-extrabold leading-none tracking-[-0.04em]")}>
                  <Grad>{p.n}</Grad>
                </p>
                <h3 className={cx(H, "mt-4 text-[1.375rem] font-bold leading-tight tracking-[-0.01em]")}>{p.t}</h3>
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

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="border-t border-white/10 bg-[#171717] py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Eyebrow>Perguntas frequentes</Eyebrow>
          <h2 id="faq-title" className={cx(H, "mt-5 text-[clamp(1.9rem,1.3rem+2.2vw,2.75rem)] font-bold tracking-[-0.03em]")}>
            Antes de falar com a gente
          </h2>
          <div className="mt-10">
            <FaqList faqs={faqs} />
          </div>
          <div className="mt-12">
            <Cta label="faq" className="w-full sm:w-auto" />
          </div>
        </div>
      </section>

      <StickyCta label="Solicite seu diagnóstico" location={LOC} />
      <LpFooter />
    </div>
  );
}
