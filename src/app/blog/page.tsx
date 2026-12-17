import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  title: "Blog — E9 Tecnologia",
  description: "Gestão financeira, fiscal e boas práticas para empresas que precisam de controle operacional real.",
};

const posts = [
  {
    slug: "09-captura-automatica-nfe-nfse",
    titulo: "NF-e e NFS-e recebidas: captura automática, cancelamento e manifestação do destinatário",
    resumo: "As notas emitidas contra o CNPJ da sua empresa chegam por e-mail, por portal de prefeitura, ou não chegam. Veja como o E9 Gestão captura a NF-e e a NFS-e, mostra a situação de cada uma (inclusive a cancelada) e permite responder à SEFAZ sobre a NF-e, até dizer que não reconhece a operação.",
    data: "2026-12-17",
    tag: "Gestão Fiscal",
    destaque: true,
  },
  {
    slug: "08-pagamentos-api-banco-do-brasil",
    titulo: "Pagar e receber pela API do Banco do Brasil: o banco movimenta, o ERP sabe o porquê",
    resumo: "No banco, um pagamento ou um recebimento é uma linha no extrato. No E9 Gestão, tem nota, cliente ou fornecedor, anexo e histórico. Com a API do Banco do Brasil, você paga e cobra direto do sistema, sem digitar duas vezes.",
    data: "2026-12-07",
    tag: "Gestão Financeira",
    destaque: false,
  },
  {
    slug: "05-unidades-de-negocio-erp",
    titulo: "Multi-empresa no ERP: como gerenciar vários CNPJs em uma única plataforma",
    resumo: "Grupos com matriz e filiais, holdings, redes de franquias — cada empresa com seu próprio CNPJ, sua própria DRE e seu financeiro independente, mas todas centralizadas numa única plataforma com cadastros compartilhados.",
    data: "2026-06-02",
    tag: "Gestão Empresarial",
    destaque: false,
  },
  {
    slug: "03-cobranca-recorrente-e9-gestao",
    titulo: "Cobrança recorrente no E9 Gestão: geração em lote, baixa automática e controle de inadimplência",
    resumo: "Empresas com muitos clientes recorrentes perdem horas emitindo cobranças manualmente e ainda ficam sem visibilidade real de quem pagou. O E9 Gestão automatiza a geração em lote, a baixa e o acompanhamento de inadimplência — tudo integrado ao financeiro.",
    data: "2026-05-21",
    tag: "Gestão Financeira",
    destaque: false,
  },
  {
    slug: "02-conciliacao-bancaria-e9-gestao",
    titulo: "Conciliação bancária no E9 Gestão: como funciona na prática",
    resumo: "Conciliar extrato bancário consome horas toda semana para quem faz manualmente. O E9 Gestão sugere o cruzamento, oferece atalhos para os casos que precisam de ação humana e integra diretamente com os principais bancos.",
    data: "2026-05-15",
    tag: "Gestão Financeira",
    destaque: false,
  },
  {
    slug: "01-dre-desatualizada",
    titulo: "Por que a DRE da sua empresa está sempre desatualizada — e o que fazer sobre isso",
    resumo: "A maioria das empresas descobre os resultados do mês 15 dias depois que ele terminou. Isso não é inevitável — é uma consequência de como o sistema foi construído.",
    data: "2026-05-13",
    tag: "Gestão Financeira",
    destaque: false,
  },
];

const tagColors: Record<string, string> = {
  "Gestão Financeira":  "bg-[#005792]/8 text-[#005792]",
  "Gestão Empresarial": "bg-violet-50 text-violet-700",
  "Financeiro":         "bg-sky-50 text-sky-700",
  "Gestão Fiscal":      "bg-emerald-50 text-emerald-700",
};

export default function BlogPage() {
  const [destaque, ...demais] = posts;

  return (
    <>
      <Header />
      <main className="flex-1">

        {/* Hero */}
        <section
          className="text-white pt-20 pb-20 px-4 sm:px-6"
          style={{ background: "linear-gradient(135deg, #003f6b 0%, #005792 60%, #006aaf 100%)" }}
        >
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 mb-6">
              <span className="w-6 h-px bg-cyan-400" />
              Blog E9 Tecnologia
              <span className="w-6 h-px bg-cyan-400" />
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-4">
              Gestão empresarial{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #ffcb05 0%, #ffd740 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                na prática
              </span>
            </h1>
            <p className="text-white/65 text-lg max-w-xl mx-auto">
              Financeiro, fiscal e boas práticas para empresas que querem crescer com controle real.
            </p>
          </div>
        </section>

        {/* Posts */}
        <section className="bg-slate-50 py-20 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">

            {/* Post destaque */}
            {destaque && (
              <Link
                href={`/blog/${destaque.slug}`}
                className="block bg-white rounded-2xl border border-slate-100 p-8 mb-6 hover:shadow-md hover:border-[#005792]/20 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${tagColors[destaque.tag] ?? "bg-slate-100 text-slate-600"}`}>
                    {destaque.tag}
                  </span>
                  <span className="bg-[#ffcb05]/20 text-amber-700 text-xs font-bold px-2.5 py-1 rounded-full">
                    Mais recente
                  </span>
                  <time className="text-slate-400 text-xs ml-auto">
                    {(([a, m, d]) => new Date(+a, +m - 1, +d).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" }))(destaque.data.split("-"))}
                  </time>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-3 leading-snug group-hover:text-[#005792] transition-colors">
                  {destaque.titulo}
                </h2>
                <p className="text-slate-400 leading-relaxed mb-4">{destaque.resumo}</p>
                <span className="inline-flex items-center gap-1.5 text-[#005792] text-sm font-bold">
                  Ler artigo <ArrowRightIcon className="h-4 w-4" />
                </span>
              </Link>
            )}

            {/* Demais posts */}
            <div className="space-y-4">
              {demais.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="flex gap-6 bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-md hover:border-[#005792]/20 transition-all duration-300 group"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${tagColors[post.tag] ?? "bg-slate-100 text-slate-600"}`}>
                        {post.tag}
                      </span>
                      <time className="text-slate-400 text-xs">
                        {(([a, m, d]) => new Date(+a, +m - 1, +d).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" }))(post.data.split("-"))}
                      </time>
                    </div>
                    <h2 className="text-base font-black text-slate-900 mb-2 leading-snug group-hover:text-[#005792] transition-colors">
                      {post.titulo}
                    </h2>
                    <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">{post.resumo}</p>
                  </div>
                  <div className="flex-shrink-0 self-center">
                    <ArrowRightIcon className="h-5 w-5 text-slate-300 group-hover:text-[#005792] transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
