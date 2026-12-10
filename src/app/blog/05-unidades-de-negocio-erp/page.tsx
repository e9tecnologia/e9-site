import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlogPostLayout from "@/components/BlogPostLayout";

export const metadata: Metadata = {
  title: "Multi-empresa no ERP: como gerenciar vários CNPJs em uma única plataforma — E9 Blog",
  description: "Grupos com matriz e filiais, holdings, franqueados — cada empresa com seu CNPJ, sua DRE e seu financeiro, mas compartilhando cadastros e centralizados numa única plataforma.",
  alternates: { canonical: "https://e9.com.br/blog/05-unidades-de-negocio-erp" },
  openGraph: {
    images: [{ url: "https://e9.com.br/images/blog/multi-empresa-multiplas-telas.jpg", width: 1200, height: 630 }],
  },
};

export default function Post() {
  return (
    <BlogPostLayout
      titulo="Multi-empresa no ERP: como gerenciar vários CNPJs em uma única plataforma"
      tag="Gestão Empresarial"
      data="2026-06-02"
      leitura="6 min"
      slug="05-unidades-de-negocio-erp"
      autor="Raphael Calazans"
      resumo="Grupos com matriz e filiais, holdings, redes de franquias — cada empresa com seu próprio CNPJ, sua própria DRE e seu financeiro independente, mas todas centralizadas numa única plataforma com cadastros que podem ser compartilhados."

    >

      {/* Gancho com posts anteriores */}
      <div className="not-prose my-2 rounded-2xl border border-[#ffcb05]/40 bg-amber-50 p-5 flex gap-4 items-start">
        <span className="text-2xl mt-0.5">💡</span>
        <div>
          <p className="text-sm font-bold text-amber-800 mb-1">Parte da série: financeiro integrado</p>
          <p className="text-sm text-amber-700">
            Nos posts anteriores mostramos como{" "}
            <Link href="/blog/01-dre-desatualizada" className="underline font-semibold hover:text-amber-900">
              manter a DRE atualizada
            </Link>
            ,{" "}
            <Link href="/blog/02-conciliacao-bancaria-e9-gestao" className="underline font-semibold hover:text-amber-900">
              conciliar o banco com sugestões do sistema
            </Link>{" "}
            e{" "}
            <Link href="/blog/03-cobranca-recorrente-e9-gestao" className="underline font-semibold hover:text-amber-900">
              automatizar a cobrança recorrente
            </Link>
            . Aqui mostramos como tudo isso funciona quando você não tem uma empresa — tem várias.
          </p>
        </div>
      </div>

      <p>
        Quem cresce acaba com mais de uma empresa. Pode ser uma holding com CNPJs distintos para cada operação. Uma rede com lojas em cidades diferentes, cada uma registrada separadamente. Um grupo com uma empresa de serviços e outra de comércio. Um franqueado com três unidades sob CNPJs próprios.
      </p>

      <p>
        O problema não é ter várias empresas — é gerenciá-las em sistemas separados.
      </p>

      <figure className="not-prose my-8 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
        <Image
          src="/images/blog/multi-empresa-multiplas-telas.jpg"
          alt="Gestor acompanhando múltiplos sistemas ao mesmo tempo"
          width={800}
          height={450}
          className="w-full object-cover max-h-72"
        />
        <figcaption className="text-xs text-slate-400 text-center py-3 px-4 border-t border-slate-100">
          Cada CNPJ num sistema diferente: login separado, fechamento separado, visão consolidada que não existe
        </figcaption>
      </figure>

      <p>
        Cada CNPJ com seu próprio software, sua própria base de dados, seu próprio processo de fechamento. O gestor que precisa da visão consolidada do grupo passa horas exportando planilhas de sistemas diferentes e somando na mão. E quando um número não fecha, começa a investigar em qual dos sistemas está o erro.
      </p>

      <h2>O modelo de matriz e filiais</h2>

      <p>
        O E9 Gestão opera com um modelo de <strong>multi-empresa</strong>: uma única plataforma que abriga todas as empresas do grupo. Cada empresa tem seu próprio CNPJ, seu próprio plano de contas, seu próprio financeiro e sua própria DRE. Mas todas convivem no mesmo ambiente — com acesso unificado e cadastros que podem ser compartilhados.
      </p>

      <p>
        A estrutura funciona como matriz e filiais. Cada empresa mantém autonomia total — mas o sistema permite que a matriz compartilhe cadastros base com as filiais: fornecedores, clientes, produtos, serviços, tabelas de preço. Quando faz sentido compartilhar, o registro existe uma única vez; quando não faz, cada empresa mantém o seu.
      </p>

      {/* Diagrama matriz/filiais */}
      <div className="not-prose my-10">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-5 text-center">Uma plataforma, múltiplas empresas</p>

        <div className="flex justify-center mb-3">
          <div className="rounded-2xl bg-[#005792] text-white px-6 py-4 text-center w-64">
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-300 mb-1">Matriz</p>
            <p className="text-sm font-bold">Holding / Empresa Principal</p>
            <p className="text-xs text-white/60 mt-1">Cadastros centralizados · Visão consolidada</p>
          </div>
        </div>

        <div className="flex justify-center mb-3">
          <div className="w-px h-6 bg-slate-300" />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {[
            { label: "Empresa 01", desc: "CNPJ próprio · DRE própria · Financeiro independente" },
            { label: "Empresa 02", desc: "CNPJ próprio · DRE própria · Financeiro independente" },
            { label: "Empresa 03", desc: "CNPJ próprio · DRE própria · Financeiro independente" },
          ].map((f) => (
            <div key={f.label} className="flex-1 rounded-2xl bg-slate-50 border border-slate-200 px-4 py-4 text-center">
              <p className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">{f.label}</p>
              <p className="text-xs text-slate-500">{f.desc}</p>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-400 text-center mt-4">Cada empresa com autonomia total — cadastros podem ser compartilhados quando faz sentido</p>
      </div>

      <h2>O que pode ser compartilhado — e o que é sempre independente</h2>

      <p>
        O que é operacional fica sempre isolado por empresa. O que é estrutural pode, opcionalmente, ser centralizado na matriz e compartilhado com as filiais.
      </p>

      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">

        <div className="rounded-2xl border border-[#005792]/20 bg-blue-50 p-5">
          <p className="text-xs font-bold text-[#005792] uppercase tracking-wider mb-3">Pode ser compartilhado (opcional)</p>
          <div className="space-y-2">
            {[
              "Cadastro de clientes",
              "Cadastro de fornecedores",
              "Produtos e serviços",
              "Tabelas de preço",
              "Usuários e permissões de acesso",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span className="text-[#005792] font-bold flex-shrink-0">✓</span>
                <p className="text-xs text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Sempre independente por empresa</p>
          <div className="space-y-2">
            {[
              "CNPJ e dados fiscais",
              "Plano de contas e classificações",
              "Contas bancárias",
              "Lançamentos financeiros",
              "DRE e relatórios gerenciais",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span className="text-slate-400 font-bold flex-shrink-0">✓</span>
                <p className="text-xs text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      <p>
        Um cliente cadastrado uma vez fica disponível para emitir nota fiscal em qualquer empresa do grupo. Um fornecedor negociado pela matriz pode ser usado pelas filiais sem retrabalho de cadastro. O produto tem um único registro — mas cada empresa pratica o preço e a margem que quiser.
      </p>

      <h2>Onde isso resolve problemas reais</h2>

      <p>O padrão se repete em segmentos diferentes — o que muda é o nome das empresas, não o problema.</p>

      {/* Cards com foto */}
      <div className="not-prose my-8 space-y-6">

        <div className="rounded-2xl border border-slate-200 overflow-hidden">
          <figure className="m-0">
            <Image
              src="/images/blog/multi-empresa-loja-varejo.jpg"
              alt="Atendente em loja de varejo entregando sacola para cliente"
              width={800}
              height={450}
              className="w-full object-cover h-48"
            />
          </figure>
          <div className="p-5">
            <p className="text-sm font-bold text-slate-800 mb-2">Rede de lojas ou franquias</p>
            <p className="text-sm text-slate-500">
              Três lojas abertas em dois anos, cada uma com seu CNPJ. O catálogo de produtos é único na matriz — as filiais vendem a partir dele. O dono que passava o primeiro dia útil do mês montando o consolidado em planilha passa a ver o resultado das três lojas num único painel, em tempo real.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 overflow-hidden">
          <figure className="m-0">
            <Image
              src="/images/blog/multi-empresa-holding-rural.jpg"
              alt="Vista aérea de trator com vacas em campo verde"
              width={800}
              height={450}
              className="w-full object-cover h-48"
            />
          </figure>
          <div className="p-5">
            <p className="text-sm font-bold text-slate-800 mb-2">Holding rural com múltiplas propriedades</p>
            <p className="text-sm text-slate-500">
              Duas fazendas registradas como empresas separadas — uma com foco em grãos, outra em pecuária. Fornecedores de insumos negociados centralmente pela holding. Cada propriedade com sua própria contabilidade, seu próprio fluxo de caixa e sua própria DRE. O resultado consolidado do grupo disponível sem exportar nada.
            </p>
          </div>
        </div>

      </div>

      {/* Grid de segmentos */}
      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-base mb-2">🏭</p>
          <p className="text-sm font-bold text-slate-800 mb-1">Indústria com comercial separado</p>
          <p className="text-sm text-slate-500">Fábrica e distribuidora em CNPJs distintos. A indústria produz e transfere para a comercial, que vende. Cada CNPJ com seu próprio financeiro — mas o grupo vê o resultado consolidado sem planilha.</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-base mb-2">🎪</p>
          <p className="text-sm font-bold text-slate-800 mb-1">Grupo de eventos</p>
          <p className="text-sm text-slate-500">Produtora, locadora de equipamentos e buffet sob o mesmo grupo — cada um com seu CNPJ. Clientes e fornecedores compartilhados, mas a DRE de cada operação fechada separadamente.</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-base mb-2">🏥</p>
          <p className="text-sm font-bold text-slate-800 mb-1">Rede de clínicas ou serviços</p>
          <p className="text-sm text-slate-500">Grupo com unidades em bairros ou cidades diferentes, cada uma registrada como empresa. Tabela de serviços e cadastro de convênios centralizados na matriz. Faturamento e resultado independentes por unidade.</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-base mb-2">💼</p>
          <p className="text-sm font-bold text-slate-800 mb-1">Prestadora de serviços com filiais</p>
          <p className="text-sm text-slate-500">Empresa de TI, consultoria ou engenharia com escritórios regionais. Cada filial atende seus contratos e fecha sua própria DRE — enquanto a matriz consolida o resultado do grupo e centraliza o cadastro de clientes.</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-base mb-2">🏗️</p>
          <p className="text-sm font-bold text-slate-800 mb-1">Construtora com imobiliária</p>
          <p className="text-sm text-slate-500">A construtora executa obras e a imobiliária administra os imóveis do grupo. Compartilham equipe administrativa e alguns fornecedores, mas têm financeiro e DRE completamente separados.</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-base mb-2">🚛</p>
          <p className="text-sm font-bold text-slate-800 mb-1">Distribuidora com filiais regionais</p>
          <p className="text-sm text-slate-500">Matriz em São Paulo, filiais no interior. Mesma tabela de produtos e fornecedores, mas cada filial com seu estoque, suas notas fiscais e seu resultado financeiro próprio.</p>
        </div>

      </div>

      <h2>Uma visão de resultado por empresa — e do grupo inteiro</h2>

      <figure className="not-prose my-8 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
        <Image
          src="/images/blog/multi-empresa-gestora-relatorios.jpg"
          alt="Gestora analisando relatórios financeiros com gráficos ao fundo"
          width={800}
          height={600}
          className="w-full object-cover max-h-80"
        />
        <figcaption className="text-xs text-slate-400 text-center py-3 px-4 border-t border-slate-100">
          Com multi-empresa no ERP, o fechamento mensal deixa de ser um processo de dias e passa a ser uma visão disponível em tempo real
        </figcaption>
      </figure>

      <p>
        O que muda no dia a dia do gestor: ele faz login uma vez e escolhe em qual empresa está trabalhando — ou abre a visão consolidada do grupo. Não há sistema diferente por empresa, não há login separado para cada CNPJ.
      </p>

      <div className="not-prose my-8 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <p className="text-xs font-bold text-red-400 uppercase tracking-wider mb-3">Antes — sistemas separados por empresa</p>
            <div className="space-y-2">
              {[
                "Login diferente para cada empresa",
                "Cadastro duplicado em cada sistema",
                "Fechamento feito empresa por empresa",
                "Consolidado do grupo via planilha",
                "Atualização de tabela de preços feita N vezes",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <span className="text-red-400 font-bold mt-0.5 flex-shrink-0">✗</span>
                  <p className="text-sm text-slate-600">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-emerald-500 uppercase tracking-wider mb-3">Depois — multi-empresa no E9 Gestão</p>
            <div className="space-y-2">
              {[
                "Um login, acesso a todas as empresas",
                "Cadastros centralizados e compartilhados",
                "DRE independente por CNPJ em tempo real",
                "Consolidado do grupo com um clique",
                "Tabela de preço atualizada uma vez, refletida em todas",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold mt-0.5 flex-shrink-0">✓</span>
                  <p className="text-sm text-slate-600">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <h2>Unidades de negócio dentro de uma empresa</h2>

      <p>
        Dentro de cada empresa do grupo, o E9 Gestão oferece ainda um nível adicional de controle: as <strong>unidades de negócio</strong>. São divisões internas de um mesmo CNPJ — úteis quando uma única empresa opera em frentes distintas e o gestor quer ver o resultado de cada uma separadamente, sem precisar abrir outro CNPJ para isso.
      </p>

      <p>
        Uma fazenda com cafeicultura e bovinocultura no mesmo CNPJ. Uma distribuidora que também presta assistência técnica. Uma construtora que também aluga imóveis próprios. Cada frente pode ter sua DRE interna, com custos e receitas atribuídos separadamente — enquanto o CNPJ permanece único.
      </p>

      <div className="not-prose rounded-2xl border border-slate-200 bg-slate-50 p-5 my-6 flex gap-4 items-start">
        <span className="text-xl mt-0.5">📌</span>
        <div>
          <p className="text-sm font-bold text-slate-700 mb-1">Multi-empresa vs. unidades de negócio</p>
          <p className="text-sm text-slate-500">
            <strong className="text-slate-700">Multi-empresa</strong> é para CNPJs diferentes que precisam de controle fiscal e financeiro separado mas operam na mesma plataforma.{" "}
            <strong className="text-slate-700">Unidades de negócio</strong> é para frentes distintas dentro de um mesmo CNPJ que precisam de visibilidade de resultado separada.
            Os dois podem ser usados juntos.
          </p>
        </div>
      </div>

      <p>
        Para grupos que ainda gerenciam cada empresa em um sistema diferente, a consolidação numa plataforma única é a mudança que tem maior impacto no tempo de gestão. O fechamento que levava dias — reunindo planilhas de sistemas distintos — passa a ser uma visão disponível em tempo real.
      </p>

    </BlogPostLayout>
  );
}
