import Image from "next/image";
import type { ReactNode } from "react";
import { Inter, Manrope } from "next/font/google";
import { site } from "@/config/site";
import { leadIntegrationReady } from "@/config/env";
import { pageMetadata } from "@/lib/seo";
import type { FAQ } from "@/content/types";
import { FaqList } from "@/components/Faq";
import { LeadForm } from "@/components/LeadForm";
import { Logo } from "@/components/Logo";
import { TestimonialCards } from "@/components/TestimonialCards";
import { TrackedLink } from "@/components/TrackedLink";
import { ArrowIcon, CheckIcon, cx } from "@/components/ui";
import { CountUp, StickyCta } from "./LpClient";

/**
 * LP de anúncio para o setor automotivo, modelada na estrutura comercial da AEG (proposta veículos),
 * com identidade e números da própria DX (informados pela agência). Fora do índice e do sitemap.
 * Todos os CTAs levam ao formulário próprio (#diagnostico).
 *
 * MATERIAIS: preencha os caminhos abaixo quando as fotos reais estiverem em public/lp/automotivo/.
 * Enquanto estiverem vazios, a página mostra uma composição tipográfica no lugar (sem fotos falsas).
 */
const HERO_PHOTO: string | null = null; // fundador dentro de uma loja Repassei Veículos, carros ao fundo (vertical, ~4:5)
const STORE_PHOTOS: { src: string; alt: string }[] = []; // lojas Repassei (BC e Santa Cruz do Sul), pátio, equipe, negociações
const CLIENT_LOGOS: { src: string; alt: string }[] = []; // só marcas autorizadas, PNG/SVG monocromático branco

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

function Cta({ children = "Solicite seu diagnóstico", label, className, light = true }: { children?: ReactNode; label: string; className?: string; light?: boolean }) {
  return (
    <TrackedLink
      href="#diagnostico"
      trackLabel={label}
      trackLocation={LOC}
      className={cx(
        "pressable group inline-flex min-h-14 items-center justify-center gap-3 rounded-[14px] px-6 text-center text-[0.8125rem] font-semibold uppercase tracking-[0.05em] sm:px-7 sm:text-[0.9375rem] sm:tracking-[0.06em] transition-colors focus-visible:outline-offset-4",
        light ? "bg-white text-black hover:bg-[#e6e6e6]" : "border border-white/25 text-white hover:border-white hover:bg-white/5",
        className,
      )}
    >
      {children}
      <ArrowIcon className="transition-transform duration-200 group-hover:translate-x-0.5" />
    </TrackedLink>
  );
}

const Eyebrow = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={cx("text-[0.75rem] font-semibold uppercase leading-5 tracking-[0.22em] text-[#a3a3a3]", className)}>{children}</p>
);

const Mark = ({ children }: { children: ReactNode }) => <span className="box-decoration-clone rounded-[6px] bg-white px-[0.18em] py-[0.02em] text-black">{children}</span>;

const stats = [
  { value: 15, prefix: "+", suffix: "", unit: "anos", label: "No setor automotivo" },
  { value: 2, prefix: "", suffix: "", unit: "lojas", label: "Próprias de veículos" },
  { value: 100, prefix: "+", suffix: "", unit: "carros", label: "Vendidos por mês nas nossas operações" },
  { value: 120, prefix: "+", suffix: "", unit: "clientes", label: "Ativos na Digital Xpert" },
];

const dores = [
  { t: "Leads sem atendimento", d: "Clientes interessados que não recebem resposta no momento certo." },
  { t: "Estoque parado", d: "Veículos que permanecem no pátio enquanto seu capital fica imobilizado." },
  { t: "Falta de previsibilidade", d: "Uma operação que depende do movimento espontâneo da loja para vender." },
  { t: "Vendedores sobrecarregados", d: "Seu time comercial perde tempo qualificando contatos em vez de negociar e fechar vendas." },
];

const pilares = [
  {
    n: "01",
    t: "Marketing",
    lead: "Atraímos os clientes certos.",
    d: "Estratégias de tráfego pago desenvolvidas especificamente para o mercado automotivo.",
    items: ["Meta Ads", "Google Ads", "Campanhas de compra, venda e troca", "Criativos de alta conversão", "Estratégias para giro de estoque", "Otimização contínua"],
  },
  {
    n: "02",
    t: "Tecnologia",
    lead: "Transformamos contatos em oportunidades.",
    d: "Nossa tecnologia de CRM e inteligência artificial atende, qualifica, recupera contatos e organiza os agendamentos da sua loja.",
    items: ["Atendimento 24 horas", "Qualificação automática", "Agendamento de visitas", "CRM integrado", "Follow-up inteligente", "Centralização das oportunidades"],
  },
  {
    n: "03",
    t: "Comercial",
    lead: "Ajudamos sua operação a aproveitar cada oportunidade.",
    d: "Acompanhamento comercial para melhorar o aproveitamento dos leads e aumentar a eficiência da sua equipe.",
    items: ["Análise de indicadores", "Estruturação de processos", "Estratégias de atendimento", "Acompanhamento dos agendamentos", "Identificação de gargalos comerciais"],
  },
];

const fluxo = ["Anúncios", "Leads", "Atendimento", "Qualificação", "Agendamento", "Visitas", "Vendas"];

const lavin = [
  { t: "Atendimento imediato", d: "O cliente recebe resposta na hora, inclusive fora do horário da loja." },
  { t: "Recuperação de oportunidades", d: "Retoma quem parou de responder, sem depender da memória do vendedor." },
  { t: "Qualificação automática", d: "Entende o que o cliente procura antes de passar para a equipe." },
  { t: "Agendamentos organizados", d: "Visitas marcadas e registradas, prontas para o time comercial." },
  { t: "Gestão centralizada", d: "Todos os contatos e conversas em um só lugar." },
  { t: "Acompanhamento em tempo real", d: "Indicadores do atendimento e do comercial sempre à vista." },
];

const segmentos = [
  { t: "Intermediação de veículos", d: "Captação de proprietários interessados em vender seus carros e geração de avaliações presenciais.", foco: true },
  { t: "Lojas de veículos", d: "Geração de demanda para venda de estoque, compra e troca de veículos.", foco: true },
  { t: "Lojas de repasse", d: "Captação de veículos e geração de compradores interessados em oportunidades abaixo do mercado.", foco: true },
  { t: "Lojas de motos", d: "Campanhas para venda de motocicletas, financiamento e captação de oportunidades.", foco: false },
  { t: "Mecânicas e funilarias", d: "Captação de clientes interessados em serviços automotivos.", foco: false },
  { t: "Estéticas automotivas", d: "Estratégias para gerar demanda por serviços especializados.", foco: false },
];

const diagnostico = ["Seu posicionamento digital", "Suas campanhas de marketing", "Seu processo de atendimento", "Seu aproveitamento de leads", "Suas oportunidades de crescimento"];

const faqs: FAQ[] = [
  { q: "A Digital Xpert atende somente empresas do setor automotivo?", a: "Nossa principal especialização está no setor automotivo, com estratégias específicas para diferentes modelos de negócio desse mercado." },
  { q: "Qual é o diferencial da Digital Xpert?", a: "Além da experiência em marketing, temos duas lojas próprias de veículos. Desenvolvemos as estratégias dentro das nossas operações e usamos essa experiência para atender nossos clientes." },
  { q: "Vocês trabalham com Meta Ads e Google Ads?", a: "Sim. Desenvolvemos campanhas personalizadas de acordo com os objetivos comerciais e as características de cada operação." },
  { q: "Vocês também oferecem inteligência artificial?", a: "Sim. Com a LAVIN.IA, oferecemos tecnologia de atendimento, qualificação, CRM e agendamento de oportunidades." },
  { q: "Preciso contratar todos os serviços?", a: "Não. A estrutura é definida de acordo com as necessidades da sua operação, identificadas durante o diagnóstico." },
  { q: "Como funciona o diagnóstico?", a: "Nosso time analisa seu cenário atual, identifica oportunidades e apresenta as estratégias mais adequadas ao seu modelo de negócio." },
  { q: "Quanto preciso investir?", a: "O investimento é definido de acordo com o escopo, os objetivos e a estrutura da sua operação. O investimento em mídia é pago diretamente ao Google e ao Meta, separado dos honorários da agência." },
];

/** Cartão das operações próprias: aparece no lugar da foto enquanto ela não chega (e sobre ela, depois). */
function OperacoesCard({ className }: { className?: string }) {
  return (
    <div className={cx("rounded-[24px] border border-white/10 bg-[#171717]/90 p-6 backdrop-blur-md", className)}>
      <Eyebrow>Operações próprias</Eyebrow>
      <p className={cx(H, "mt-3 text-[1.5rem] font-bold leading-tight tracking-[-0.02em]")}>Repassei Veículos</p>
      <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
        {[
          ["Balneário Camboriú", "SC"],
          ["Santa Cruz do Sul", "RS"],
        ].map(([c, uf]) => (
          <li key={c} className="flex items-center justify-between py-3 text-[0.95rem]">
            <span>{c}</span>
            <span className="text-[#a3a3a3]">{uf}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 flex items-baseline gap-2">
        <span className={cx(H, "text-[2.5rem] font-extrabold leading-none tracking-[-0.03em]")}>+100</span>
        <span className="text-sm leading-5 text-[#a3a3a3]">carros vendidos por mês nas nossas lojas</span>
      </p>
    </div>
  );
}

export default function LpAutomotivo() {
  return (
    <div className={cx(head.variable, body.variable, "surface-dark bg-[#090909] text-white [font-family:var(--lp-body)]")}>
      {/* Barra superior simples */}
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <p className="text-[1.35rem]">
            <Logo />
            <span className="sr-only">{site.name}</span>
          </p>
          <nav aria-label="Seções" className="hidden items-center gap-8 text-sm text-[#a3a3a3] lg:flex">
            <a className="hover:text-white" href="#diferencial">Diferencial</a>
            <a className="hover:text-white" href="#solucao">Solução</a>
            <a className="hover:text-white" href="#lavin">LAVIN.IA</a>
            <a className="hover:text-white" href="#cases">Cases</a>
          </nav>
          <Cta label="header" className="hidden !min-h-11 !px-5 !text-[0.8125rem] sm:inline-flex">Diagnóstico</Cta>
        </div>
      </header>

      {/* 01 · Primeira dobra */}
      <section id="lp-topo" className="relative isolate overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_80%_20%,rgb(255_255_255/0.10),transparent_60%),radial-gradient(40%_50%_at_0%_100%,rgb(255_255_255/0.05),transparent_70%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:pb-24 lg:pt-36">
          <div>
            <Eyebrow className="hero-rise">Marketing especializado no setor automotivo</Eyebrow>
            <h1 className={cx(H, "hero-rise mt-6 text-[clamp(2.4rem,1.3rem+4.4vw,4.75rem)] font-extrabold leading-[1.2] tracking-[-0.035em]")} style={{ ["--d" as string]: "60ms" }}>
              Ajudamos sua loja de carros a <Mark>vender mais</Mark> todos os meses.
            </h1>
            <p className="hero-rise mt-7 max-w-[36rem] text-[1.0625rem] leading-[1.65] text-[#a3a3a3] sm:text-[1.125rem]" style={{ ["--d" as string]: "140ms" }}>
              Colocamos à sua disposição a mesma estrutura de marketing, tecnologia e vendas que utilizamos para comercializar{" "}
              <strong className="font-semibold text-white">mais de 100 carros por mês</strong> nas nossas próprias lojas.
            </p>
            <div className="hero-rise mt-10" style={{ ["--d" as string]: "220ms" }}>
              <Cta label="hero" className="w-full sm:w-auto" />
              <p className="mt-4 text-sm leading-5 text-[#a3a3a3]">Converse com um especialista que vive o mercado automotivo na prática.</p>
            </div>
          </div>

          <div className="relative">
            {HERO_PHOTO ? (
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/10">
                <Image src={HERO_PHOTO} alt="Fundador da Digital Xpert em uma loja Repassei Veículos" fill priority sizes="(min-width: 1024px) 34rem, 100vw" className="object-cover" />
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#090909] to-transparent" />
                <OperacoesCard className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6" />
              </div>
            ) : (
              <OperacoesCard className="hero-rise lg:ml-auto lg:max-w-[26rem]" />
            )}
          </div>
        </div>

        {/* Indicadores */}
        <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-28">
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {stats.map((s, i) => (
              <li
                key={s.unit}
                className={cx("reveal flex flex-col justify-between rounded-[24px] p-5 sm:p-7", i % 2 === 1 ? "bg-white text-black" : "border border-white/10 bg-[#171717]")}
                style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
              >
                <p className={cx(H, "text-[clamp(2.4rem,1.6rem+2.6vw,3.75rem)] font-extrabold leading-none tracking-[-0.04em]")}>
                  <CountUp value={s.value} prefix={s.prefix} />
                </p>
                <div className="mt-6">
                  <p className="text-[0.95rem] font-semibold uppercase tracking-[0.08em]">{s.unit}</p>
                  <p className={cx("mt-1 text-sm leading-5", i % 2 === 1 ? "text-black/60" : "text-[#a3a3a3]")}>{s.label}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 02 · Quem escolhe a DX */}
      <section aria-labelledby="marcas" className="border-y border-white/10 bg-[#171717] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
          <h2 id="marcas" className={cx(H, "reveal mx-auto max-w-[22ch] text-[clamp(1.9rem,1.2rem+2.6vw,3.25rem)] font-bold leading-[1.18] tracking-[-0.03em]")}>
            Quem entende do mercado automotivo escolhe quem <Mark>vive</Mark> o mercado automotivo.
          </h2>
          <p className="reveal mx-auto mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-[#a3a3a3]">
            Mais de <strong className="font-semibold text-white">200 negócios atendidos</strong> com estratégias desenvolvidas para gerar oportunidades reais de venda.
          </p>
        </div>
        {CLIENT_LOGOS.length ? (
          <div className="mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
            <ul className="flex w-max animate-[lp-marquee_40s_linear_infinite] items-center gap-16 motion-reduce:animate-none">
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((l, i) => (
                <li key={i} className="relative h-10 w-36 shrink-0 opacity-70" aria-hidden={i >= CLIENT_LOGOS.length}>
                  <Image src={l.src} alt={i < CLIENT_LOGOS.length ? l.alt : ""} fill sizes="9rem" className="object-contain" />
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      {/* 03 · Diferencial: quem vive o mercado */}
      <section id="diferencial" aria-labelledby="diferencial-title" className="scroll-mt-10 py-20 sm:py-28 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <Eyebrow>Nosso maior diferencial</Eyebrow>
            <h2 id="diferencial-title" className={cx(H, "mt-5 text-[clamp(2rem,1.2rem+2.8vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em]")}>
              Antes de fazer marketing para lojas de carros, nós vivemos o mercado automotivo.
            </h2>
            <div className="mt-8 space-y-4 text-[1.0625rem] leading-[1.7] text-[#a3a3a3]">
              <p>
                São <strong className="font-semibold text-white">mais de 15 anos</strong> no setor automotivo, <strong className="font-semibold text-white">duas lojas próprias</strong> e{" "}
                <strong className="font-semibold text-white">mais de 100 carros</strong> comercializados todos os meses nas nossas operações.
              </p>
              <p>Conhecemos os desafios de captar veículos, girar estoque, negociar, atender clientes, gerenciar vendedores e bater metas. Porque fazemos isso todos os dias.</p>
              <p>Desenvolvemos nossas estratégias dentro das nossas próprias operações e colocamos essa estrutura à disposição da sua loja.</p>
            </div>
            <Cta label="diferencial" className="mt-10 w-full sm:w-auto">Quero essa estrutura na minha loja</Cta>
          </div>

          <div className="reveal flex flex-col gap-4">
            {STORE_PHOTOS.length ? (
              <div className="grid grid-cols-2 gap-3">
                {STORE_PHOTOS.slice(0, 4).map((p, i) => (
                  <div key={p.src} className={cx("relative overflow-hidden rounded-[20px] border border-white/10", i === 0 ? "col-span-2 aspect-[16/10]" : "aspect-square")}>
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 36rem, 100vw" className="object-cover" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {[
                  ["Balneário Camboriú", "Santa Catarina"],
                  ["Santa Cruz do Sul", "Rio Grande do Sul"],
                ].map(([c, e]) => (
                  <div key={c} className="flex aspect-[4/5] flex-col justify-end rounded-[20px] border border-white/10 bg-[linear-gradient(160deg,#1d1d1d,#0d0d0d)] p-5">
                    <Eyebrow>Repassei Veículos</Eyebrow>
                    <p className={cx(H, "mt-2 text-[1.35rem] font-bold leading-tight tracking-[-0.02em]")}>{c}</p>
                    <p className="text-sm text-[#a3a3a3]">{e}</p>
                  </div>
                ))}
              </div>
            )}
            <blockquote className="rounded-[20px] border border-white/10 bg-[#171717] p-7 sm:p-9">
              <p className={cx(H, "text-[clamp(1.6rem,1.1rem+1.8vw,2.4rem)] font-bold leading-[1.12] tracking-[-0.03em]")}>“O que aplicamos na nossa loja, aplicamos na sua.”</p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* 04 · Cenário / dor */}
      <section aria-labelledby="dor-title" className="bg-[#171717] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div className="reveal">
            <Eyebrow>O cenário de hoje</Eyebrow>
            <h2 id="dor-title" className={cx(H, "mt-5 text-[clamp(2rem,1.2rem+2.8vw,3.25rem)] font-bold leading-[1.18] tracking-[-0.03em]")}>
              Sua loja não precisa de mais leads perdidos. Precisa de mais <Mark>oportunidades de venda</Mark>.
            </h2>
            <p className="mt-6 text-[1.0625rem] leading-[1.7] text-[#a3a3a3]">
              Você investe em anúncios, recebe mensagens todos os dias, mas quantos desses contatos realmente chegam até a sua loja?
            </p>
          </div>
          <ol className="grid gap-3">
            {dores.map((d, i) => (
              <li key={d.t} className="reveal grid grid-cols-[3rem_1fr] gap-4 rounded-[20px] border border-white/10 bg-[#090909] p-5 sm:p-6" style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}>
                <span className={cx(H, "text-[1.5rem] font-bold leading-none text-[#a3a3a3]")}>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className={cx(H, "text-[1.2rem] font-bold tracking-[-0.01em]")}>{d.t}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-[#a3a3a3]">{d.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="mx-auto mt-16 max-w-4xl px-5 text-center sm:px-8">
          <p className="reveal text-[1.125rem] leading-[1.7] text-white sm:text-[1.25rem]">
            O problema nem sempre está na quantidade de leads. Muitas vezes, está na falta de uma estrutura que transforme esses leads em oportunidades comerciais.
          </p>
          <Cta label="dor" className="mt-10 w-full sm:w-auto">Quero melhorar minhas vendas</Cta>
        </div>
      </section>

      {/* 05 · Solução */}
      <section id="solucao" aria-labelledby="solucao-title" className="scroll-mt-10 py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="reveal mx-auto max-w-3xl text-center">
            <Eyebrow>Nossa solução</Eyebrow>
            <h2 id="solucao-title" className={cx(H, "mt-5 text-[clamp(2rem,1.2rem+2.8vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em]")}>
              Marketing, tecnologia e comercial trabalhando juntos para sua loja vender mais.
            </h2>
            <p className="mt-6 text-[1.0625rem] leading-[1.7] text-[#a3a3a3]">
              Da primeira conversa à visita presencial. Uma estrutura integrada para atrair, atender e transformar oportunidades em vendas.
            </p>
          </div>

          <ul className="mt-16 grid gap-4 lg:grid-cols-3">
            {pilares.map((p, i) => (
              <li key={p.t} className="reveal flex flex-col rounded-[24px] border border-white/10 bg-[#171717] p-7 sm:p-8" style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                <div className="flex items-center justify-between">
                  <h3 className={cx(H, "text-[1.75rem] font-extrabold uppercase tracking-[-0.01em]")}>{p.t}</h3>
                  <span className="text-sm font-semibold text-[#a3a3a3]">{p.n}</span>
                </div>
                <p className="mt-5 text-[1.0625rem] font-semibold">{p.lead}</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-[#a3a3a3]">{p.d}</p>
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

          {/* Fluxo */}
          <div className="reveal mt-16 rounded-[24px] border border-white/10 p-6 sm:p-8">
            <Eyebrow className="text-center">Do anúncio à venda</Eyebrow>
            <ol className="mt-6 flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
              {fluxo.map((f, i) => (
                <li key={f} className="flex flex-col items-center gap-2 lg:flex-1 lg:flex-row">
                  <span
                    className={cx(
                      "flex min-h-12 w-full items-center justify-center rounded-[12px] px-3 text-center text-[0.8125rem] font-semibold uppercase tracking-[0.08em]",
                      i === fluxo.length - 1 ? "bg-white text-black" : "border border-white/15 bg-[#171717]",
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
          </div>
          <div className="mt-12 text-center">
            <Cta label="solucao" className="w-full sm:w-auto" />
          </div>
        </div>
      </section>

      {/* 06 · LAVIN.IA */}
      <section id="lavin" aria-labelledby="lavin-title" className="scroll-mt-10 border-y border-white/10 bg-[#171717] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <Eyebrow>Tecnologia própria Digital Xpert</Eyebrow>
            <h2 id="lavin-title" className={cx(H, "mt-5 text-[clamp(2rem,1.2rem+2.8vw,3.5rem)] font-bold leading-[1.18] tracking-[-0.03em]")}>
              Sua loja fecha. Suas oportunidades <Mark>não precisam parar</Mark>.
            </h2>
            <div className="mt-7 space-y-4 text-[1.0625rem] leading-[1.7] text-[#a3a3a3]">
              <p>Enquanto sua equipe descansa, existem clientes pesquisando carros, pedindo informações e tomando decisões de compra.</p>
              <p>
                Com a <strong className="font-semibold text-white">LAVIN.IA</strong>, sua operação continua atendendo 24 horas por dia, sete dias por semana. A inteligência artificial atende,
                qualifica, organiza as informações e agenda oportunidades para sua equipe comercial.
              </p>
            </div>
            <p className={cx(H, "mt-8 text-[1.25rem] font-bold leading-snug")}>Seu vendedor foca em vender. Nossa tecnologia prepara as oportunidades.</p>
            <Cta label="lavin" className="mt-10 w-full sm:w-auto">Quero conhecer a tecnologia</Cta>
          </div>

          {/* Representação da interface (sem dados reais de clientes) */}
          <figure className="reveal">
            <div className="overflow-hidden rounded-[24px] border border-white/10 bg-[#090909] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)]">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-full bg-white text-[0.75rem] font-bold text-black">IA</span>
                  <div>
                    <p className="text-sm font-semibold">LAVIN.IA</p>
                    <p className="flex items-center gap-1.5 text-xs text-[#a3a3a3]"><span className="size-1.5 rounded-full bg-[#4ade80]" />Atendendo agora · 23:41</p>
                  </div>
                </div>
                <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-[#a3a3a3]">WhatsApp</span>
              </div>
              <div className="space-y-3 p-5 text-[0.875rem] leading-relaxed">
                <p className="max-w-[78%] rounded-[16px] rounded-tl-[4px] bg-[#1f1f1f] px-4 py-3">Oi, o SUV do anúncio ainda está disponível?</p>
                <p className="ml-auto max-w-[78%] rounded-[16px] rounded-tr-[4px] bg-white px-4 py-3 text-black">Está sim! Você pretende dar um carro na troca ou prefere financiar?</p>
                <p className="max-w-[78%] rounded-[16px] rounded-tl-[4px] bg-[#1f1f1f] px-4 py-3">Tenho um carro para dar na troca.</p>
                <p className="ml-auto max-w-[78%] rounded-[16px] rounded-tr-[4px] bg-white px-4 py-3 text-black">Perfeito. Posso agendar uma avaliação na loja amanhã às 10h ou às 15h?</p>
              </div>
              <div className="grid grid-cols-3 border-t border-white/10 text-center">
                {[
                  ["Interesse", "SUV"],
                  ["Troca", "Sim"],
                  ["Status", "Agendado"],
                ].map(([k, v]) => (
                  <div key={k} className="border-r border-white/10 px-3 py-4 last:border-r-0">
                    <p className="text-[0.6875rem] uppercase tracking-[0.14em] text-[#a3a3a3]">{k}</p>
                    <p className="mt-1 text-sm font-semibold">{v}</p>
                  </div>
                ))}
              </div>
            </div>
            <figcaption className="mt-3 text-center text-xs text-[#a3a3a3]">Representação ilustrativa do atendimento. Sem dados de clientes reais.</figcaption>
          </figure>
        </div>

        <ul className="mx-auto mt-16 grid max-w-7xl gap-3 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          {lavin.map((b, i) => (
            <li key={b.t} className="reveal rounded-[20px] border border-white/10 bg-[#090909] p-6" style={{ ["--reveal-delay" as string]: `${(i % 3) * 70}ms` }}>
              <h3 className={cx(H, "text-[1.125rem] font-bold")}>{b.t}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-[#a3a3a3]">{b.d}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 07 · Cases */}
      <section id="cases" aria-labelledby="cases-title" className="scroll-mt-10 py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="reveal mb-12 max-w-3xl">
            <Eyebrow>Cases e resultados</Eyebrow>
            <h2 id="cases-title" className={cx(H, "mt-5 text-[clamp(2rem,1.2rem+2.8vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em]")}>
              Negócios reais. Estratégias reais. Resultados reais.
            </h2>
            <p className="mt-6 text-[1.0625rem] leading-[1.7] text-[#a3a3a3]">
              Conheça empresários que usam as estratégias da Digital Xpert nas suas operações. Os números são contados pelos próprios clientes nos relatos em vídeo.
            </p>
          </div>
          <TestimonialCards />
          <div className="mt-12 text-center">
            <Cta label="cases" className="w-full sm:w-auto">Quero evoluir minha operação</Cta>
          </div>
        </div>
      </section>

      {/* 08 · Segmentos */}
      <section aria-labelledby="segmentos-title" className="border-t border-white/10 bg-[#171717] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="reveal max-w-3xl">
            <Eyebrow>Segmentos atendidos</Eyebrow>
            <h2 id="segmentos-title" className={cx(H, "mt-5 text-[clamp(2rem,1.2rem+2.8vw,3.25rem)] font-bold leading-[1.06] tracking-[-0.03em]")}>
              Estratégias especializadas para cada modelo de negócio automotivo.
            </h2>
          </div>
          <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {segmentos.map((s, i) => (
              <li
                key={s.t}
                className={cx(
                  "reveal flex flex-col justify-between rounded-[24px] border p-6 sm:p-7",
                  s.foco ? "min-h-[16rem] border-white/15 bg-[#090909] lg:col-span-2" : "border-white/10 lg:col-span-2 lg:min-h-[12rem]",
                )}
                style={{ ["--reveal-delay" as string]: `${(i % 3) * 70}ms` }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#a3a3a3]">{String(i + 1).padStart(2, "0")}</span>
                  {s.foco ? <span className="rounded-full bg-white px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-black">Foco</span> : null}
                </div>
                <div className="mt-8">
                  <h3 className={cx(H, s.foco ? "text-[1.5rem]" : "text-[1.25rem]", "font-bold leading-tight tracking-[-0.02em]")}>{s.t}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-[#a3a3a3]">{s.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 09 · Time */}
      <section aria-labelledby="time-title" className="py-20 sm:py-28 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div className="reveal">
            <Eyebrow>Conheça nossa operação</Eyebrow>
            <h2 id="time-title" className={cx(H, "mt-5 text-[clamp(2rem,1.2rem+2.8vw,3.25rem)] font-bold leading-[1.06] tracking-[-0.03em]")}>
              Uma estrutura completa por trás do crescimento da sua loja.
            </h2>
            <p className="mt-6 text-[1.0625rem] leading-[1.7] text-[#a3a3a3]">
              Profissionais de tráfego pago, estratégia, criação, atendimento, tecnologia e inteligência comercial trabalhando juntos em soluções específicas para o mercado automotivo.
            </p>
          </div>
          <ul className="grid grid-cols-3 gap-3">
            {site.founders.map((f, i) => (
              <li key={f.id} className="reveal" style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] border border-white/10">
                  <Image src={f.photo} alt={f.name} fill sizes="(min-width: 1024px) 14rem, 33vw" className="object-cover object-top grayscale" />
                </div>
                <p className="mt-3 text-[0.95rem] font-semibold leading-5">{f.name}</p>
                <p className="text-xs text-[#a3a3a3]">{f.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10 · Oferta final + formulário */}
      <section id="diagnostico-sec" aria-labelledby="oferta-title" className="relative isolate overflow-hidden border-t border-white/10 py-20 sm:py-28 lg:py-32">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_20%_30%,rgb(255_255_255/0.08),transparent_70%)]" />
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-20">
          <div className="reveal">
            <h2 id="oferta-title" className={cx(H, "text-[clamp(2.2rem,1.3rem+3.2vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.035em]")}>
              Eu estou colocando a minha agência à disposição da sua loja.
            </h2>
            <p className="mt-7 text-[1.0625rem] leading-[1.7] text-[#a3a3a3]">
              A mesma estrutura que usamos para vender mais de 100 carros por mês nas nossas lojas pode ajudar a transformar o marketing e o atendimento da sua.
              Solicite um diagnóstico e descubra quais oportunidades sua empresa pode estar deixando passar.
            </p>
            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.14em]">No diagnóstico, analisamos:</p>
            <ul className="mt-4 space-y-3">
              {diagnostico.map((d) => (
                <li key={d} className="flex gap-3 text-[1rem]">
                  <span aria-hidden className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-white text-black">
                    <CheckIcon className="size-4" />
                  </span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div id="diagnostico" className="scroll-mt-6 self-start rounded-[28px] border border-white/10 bg-[#171717] p-6 sm:p-8">
            <h2 className={cx(H, "text-[1.5rem] font-bold tracking-[-0.02em]")}>Solicite seu diagnóstico</h2>
            <p className="mb-6 mt-2 text-sm leading-5 text-[#a3a3a3]">Preencha o formulário e converse com nosso time de especialistas.</p>
            <LeadForm integrationReady={leadIntegrationReady} location={LOC} />
          </div>
        </div>
      </section>

      {/* 11 · FAQ */}
      <section aria-labelledby="faq-title" className="bg-[#171717] py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 id="faq-title" className={cx(H, "text-[clamp(2rem,1.3rem+2.4vw,3rem)] font-bold tracking-[-0.03em]")}>Perguntas frequentes</h2>
          <div className="mt-10">
            <FaqList faqs={faqs} />
          </div>
          <div className="mt-12">
            <Cta label="faq" className="w-full sm:w-auto" />
          </div>
        </div>
      </section>

      <StickyCta label="Solicite seu diagnóstico" location={LOC} />
    </div>
  );
}
