import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroERP from "@/components/HeroERP";
import NumerosImpacto from "@/components/NumerosImpacto";
import ClientesSection from "@/components/ClientesSection";
import ModulosERP from "@/components/ModulosERP";
import RFIDSection from "@/components/RFIDSection";
import AutomacaoSection from "@/components/AutomacaoSection";
import DiferenciaisSection from "@/components/DiferenciaisSection";
import CasesSection from "@/components/CasesSection";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

const faqItems = [
  {
    pergunta: "O que é o E9 Gestão?",
    resposta: "O E9 Gestão é uma plataforma ERP desenvolvida e mantida pela E9 Tecnologia desde 2003. Reúne módulos de financeiro, fiscal, contabilidade, estoque, produção, vendas e RFID em uma única base de dados — sem integrações externas entre módulos.",
  },
  {
    pergunta: "O E9 Gestão funciona para empresas com múltiplos CNPJs?",
    resposta: "Sim. O sistema suporta múltiplos CNPJs em uma única instância, além de operações via CPF e unidades de negócio dentro de um mesmo CNPJ. Cada entidade tem financeiro e contabilidade independentes, mas compartilha cadastros e oferece visão consolidada do grupo.",
  },
  {
    pergunta: "Como funciona a integração bancária?",
    resposta: "O extrato entra no E9 Gestão de duas formas: pelo arquivo OFX, que você baixa no banco e importa, ou direto por integração via API, hoje com o Banco do Brasil. O sistema sugere a correspondência com os lançamentos, tem atalhos para conciliar vários de uma vez, e o que não for reconhecido é conciliado manualmente. Pagamentos e cobranças saem por arquivo ou por API. Trabalhamos com Banco do Brasil, Bradesco, Inter, Itaú e Sicoob.",
  },
  {
    pergunta: "O que é classificação contábil dinâmica?",
    resposta: "É o mecanismo pelo qual cada operação financeira ou fiscal — emissão de NF-e, pagamento, recebimento — gera o lançamento contábil automaticamente no mesmo momento, sem etapa separada de reclassificação. Com isso, a DRE fica disponível em tempo real durante todo o mês.",
  },
  {
    pergunta: "O E9 Gestão tem módulo de RFID?",
    resposta: "Sim. O módulo de RFID e rastreabilidade usa identificação por radiofrequência com coletores Android para automatizar inventário, rastreamento de ordens de serviço no chão de fábrica e controle logístico — tudo integrado ao ERP sem sistemas paralelos.",
  },
  {
    pergunta: "Desde quando a E9 Tecnologia está no mercado?",
    resposta: "A E9 Tecnologia foi fundada em 2003 e mantém o desenvolvimento do E9 Gestão com código próprio desde então. O suporte é feito pela mesma equipe que desenvolve o sistema, sem scripts de atendimento.",
  },
];

const schemaFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map(({ pergunta, resposta }) => ({
    "@type": "Question",
    name: pergunta,
    acceptedAnswer: { "@type": "Answer", text: resposta },
  })),
};

export const metadata: Metadata = {
  title: "E9 Tecnologia — Plataforma ERP para Operações Empresariais",
  description:
    "Plataforma ERP própria com módulos de financeiro, fiscal, estoque, produção, RFID, automação bancária e integração operacional. Tecnologia empresarial consolidada desde 2003.",
  alternates: { canonical: "https://e9.com.br" },
  openGraph: {
    title: "E9 Tecnologia — ERP e Automação para Operações Empresariais",
    description:
      "Plataforma ERP completa para gestão financeira, fiscal, operacional e industrial. Integração bancária, RFID e automação sem gargalos.",
    type: "website",
    locale: "pt_BR",
  },
  keywords: [
    "ERP empresarial",
    "sistema ERP",
    "gestão empresarial",
    "software ERP",
    "automação empresarial",
    "integração bancária ERP",
    "RFID industrial",
    "rastreabilidade ERP",
    "ERP financeiro",
    "ERP fiscal",
    "ERP para indústria",
    "plataforma ERP Brasil",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFaq) }}
      />
      <Header />
      <main className="flex-1">

        {/* 1 — Hero */}
        <HeroERP />

        {/* 2 — Logos de clientes */}
        <ClientesSection />

        {/* 3 — Números de impacto */}
        <NumerosImpacto />

        {/* 4 — Módulos do ERP */}
        <ModulosERP />

        {/* 5 — RFID & Rastreabilidade */}
        <RFIDSection />

        {/* 6 — Automação financeira */}
        <AutomacaoSection />

        {/* 7 — Diferenciais */}
        <DiferenciaisSection />

        {/* 8 — Cases */}
        <CasesSection />

        {/* 9 — FAQ */}
        <section className="bg-slate-50 py-20 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#005792] mb-4">
                <span className="w-6 h-px bg-[#005792]" />
                Perguntas frequentes
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
                Dúvidas sobre o E9 Gestão
              </h2>
            </div>
            <div className="space-y-3">
              {faqItems.map(({ pergunta, resposta }) => (
                <details
                  key={pergunta}
                  className="group bg-white border border-slate-100 rounded-2xl px-6 py-5 hover:border-[#005792]/20 transition-colors"
                >
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                    <span className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                      {pergunta}
                    </span>
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-100 group-open:bg-[#005792]/10 flex items-center justify-center transition-colors">
                      <svg className="h-3 w-3 text-slate-400 group-open:text-[#005792] group-open:rotate-180 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-4 text-slate-500 text-sm leading-relaxed border-t border-slate-50 pt-4">
                    {resposta}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 10 — CTA final */}
        <section className="relative py-28 px-4 sm:px-6 overflow-hidden" style={{background: "linear-gradient(135deg, #003f6b 0%, #005792 60%, #006aaf 100%)"}}>
          <div className="absolute inset-0 grid-overlay" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_80%_at_50%_50%,rgba(255,203,5,0.06),transparent)]" />
          <div className="relative max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#ffcb05] mb-6">
              <span className="w-8 h-px bg-[#ffcb05]" />
              Pronto para começar
              <span className="w-8 h-px bg-[#ffcb05]" />
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">
              Transforme sua operação com um ERP que foi feito para isso
            </h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Agende uma demonstração e veja como o E9 Gestão resolve os gargalos da sua operação — do financeiro ao chão de fábrica.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contato"
                className="inline-flex items-center justify-center gap-2 bg-[#ffcb05] text-slate-900 font-black px-8 py-4 rounded-xl hover:bg-yellow-400 transition-all hover:scale-105 glow-yellow-sm text-base"
              >
                Solicitar demonstração gratuita
                <ArrowRightIcon className="h-5 w-5" />
              </Link>
              <Link
                href="/gestao"
                className="inline-flex items-center justify-center gap-2 border border-white/15 text-slate-300 font-semibold px-8 py-4 rounded-xl hover:border-white/30 hover:text-white transition-all text-base"
              >
                Conhecer o E9 Gestão
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
