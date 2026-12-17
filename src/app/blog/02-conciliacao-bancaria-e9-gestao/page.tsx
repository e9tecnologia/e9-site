import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlogPostLayout from "@/components/BlogPostLayout";
import imgSaldo from "./saldo-banco-sistema.png";
import imgConciliarIdentificados from "./conciliar_identificados.png";
import imgNovaMov from "./novo-mov.png";
import imgMultiplos from "./multiplos_nxn.png";

export const metadata: Metadata = {
  title: "Conciliação bancária no E9 Gestão: como funciona na prática — E9 Blog",
  description: "Entenda como o E9 Gestão facilita a conciliação bancária com sugestões, ações em lote e integração com os principais bancos.",
  alternates: { canonical: "https://e9.com.br/blog/02-conciliacao-bancaria-e9-gestao" },
  openGraph: {
    images: [{ url: "https://e9.com.br/og-image.png", width: 1200, height: 630 }],
  },
};

export default function Post() {
  return (
    <BlogPostLayout
      titulo="Conciliação bancária no E9 Gestão: como funciona na prática"
      tag="Gestão Financeira"
      data="2026-05-15"
      leitura="7 min"
      slug="02-conciliacao-bancaria-e9-gestao"
      autor="Raphael Calazans"
      resumo="Conciliar extrato bancário consome horas toda semana para quem faz manualmente. O E9 Gestão sugere o cruzamento, oferece atalhos para os casos que precisam de ação humana e integra diretamente com os principais bancos."
    >

      {/* Gancho com post 01 */}
      <div className="not-prose my-2 rounded-2xl border border-[#ffcb05]/40 bg-amber-50 p-5 flex gap-4 items-start">
        <span className="text-2xl mt-0.5">💡</span>
        <div>
          <p className="text-sm font-bold text-amber-800 mb-1">Conectado ao post anterior</p>
          <p className="text-sm text-amber-700">
            No artigo{" "}
            <Link href="/blog/01-dre-desatualizada" className="underline font-semibold hover:text-amber-900">
              Por que a DRE da sua empresa está sempre desatualizada
            </Link>
            , mostramos como a classificação contábil dinâmica mantém o resultado do mês atualizado em tempo real. Mas há uma segunda peça nesse quebra-cabeça: a conciliação bancária em dia. Sem ela, entradas e saídas que já aconteceram no banco ficam invisíveis para o sistema — e a DRE fica incompleta.
          </p>
        </div>
      </div>

      <p>
        Conciliar extrato bancário é uma das tarefas mais repetitivas do financeiro. Para empresas com dezenas ou centenas de movimentações por mês, fazer isso manualmente custa horas toda semana e ainda abre espaço para erro.
      </p>

      {/* Fluxo visual */}
      <div className="not-prose my-10">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-5 text-center">O ciclo completo para ter a empresa em tempo real</p>
        <div className="flex flex-col sm:flex-row items-center gap-2">

          {/* Passo 1 */}
          <div className="flex-1 rounded-2xl bg-slate-100 border border-slate-200 px-4 py-4 text-center">
            <div className="text-2xl mb-2">🧾</div>
            <p className="text-xs font-bold text-slate-700 uppercase tracking-wide">Operação</p>
            <p className="text-xs text-slate-500 mt-1">Venda, pagamento, recebimento registrado no sistema</p>
          </div>

          <span className="text-slate-300 font-bold text-xl hidden sm:block">→</span>

          {/* Passo 2 */}
          <div className="flex-1 rounded-2xl bg-amber-50 border border-[#ffcb05]/40 px-4 py-4 text-center">
            <div className="text-2xl mb-2">🏷️</div>
            <p className="text-xs font-bold text-amber-700 uppercase tracking-wide">Classificação contábil</p>
            <p className="text-xs text-amber-600 mt-1">Cada lançamento classificado no momento da operação</p>
            <Link href="/blog/01-dre-desatualizada" className="text-[10px] text-amber-500 underline mt-2 block hover:text-amber-700">
              ver post anterior →
            </Link>
          </div>

          <span className="text-slate-300 font-bold text-xl hidden sm:block">→</span>

          {/* Passo 3 */}
          <div className="flex-1 rounded-2xl bg-blue-50 border border-[#005792]/20 px-4 py-4 text-center">
            <div className="text-2xl mb-2">🏦</div>
            <p className="text-xs font-bold text-[#005792] uppercase tracking-wide">Conciliação bancária</p>
            <p className="text-xs text-blue-600 mt-1">Extrato cruzado com o sistema — nenhum lançamento perdido</p>
          </div>

          <span className="text-slate-300 font-bold text-xl hidden sm:block">→</span>

          {/* Passo 4 */}
          <div className="flex-1 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-4 text-center">
            <div className="text-2xl mb-2">📊</div>
            <p className="text-xs font-bold text-emerald-700 uppercase tracking-wide">DRE em tempo real</p>
            <p className="text-xs text-emerald-600 mt-1">Resultado do mês disponível a qualquer momento</p>
          </div>

        </div>
        <p className="text-xs text-slate-400 text-center mt-4">
          Classificação sem conciliação gera DRE incompleta. Conciliação sem classificação gera caixa correto, mas resultado invisível. Os dois juntos fecham o ciclo.
        </p>
      </div>

      <h2>O ponto de partida: dois saldos lado a lado</h2>

      <p>
        Quando o usuário abre a tela de Conciliação Bancária, vê imediatamente a diferença entre o que o banco reporta e o que o sistema tem registrado — e começa a eliminá-la.
      </p>

      <figure className="not-prose my-8 rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-50">
        <Image
          src={imgSaldo}
          alt="Painel de saldo no banco e saldo no sistema no E9 Gestão"
          className="w-full"
        />
        <figcaption className="text-xs text-slate-400 text-center py-3 border-t border-slate-100 px-4">
          Saldo no banco e saldo no sistema lado a lado — divergências visíveis antes de começar a conciliação
        </figcaption>
      </figure>

      {/* Cards de info do saldo */}
      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
        <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
          <p className="text-xs font-bold text-red-400 uppercase tracking-wider mb-1">Saldo no banco</p>
          <p className="text-sm text-red-700">Conectado via API ou OFX. Mostra o valor real disponível, valor bloqueado e data da última atualização.</p>
        </div>
        <div className="rounded-2xl border border-[#005792]/20 bg-blue-50 p-5">
          <p className="text-xs font-bold text-[#005792] uppercase tracking-wider mb-1">Saldo no sistema</p>
          <p className="text-sm text-blue-700">O que foi registrado no E9. Inclui rendimento do mês e última movimentação — atualizado a cada conciliação.</p>
        </div>
      </div>

      <h2>Como o extrato chega no sistema</h2>

      <p>
        O E9 Gestão suporta duas formas de importar o extrato, conforme o banco e a estrutura do cliente:
      </p>

      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 flex gap-3">
          <span className="text-2xl">⚡</span>
          <div>
            <p className="text-sm font-bold text-slate-800 mb-1">Via API bancária</p>
            <p className="text-sm text-slate-500">Integração direta com o banco. O extrato entra automaticamente, sem intervenção manual.</p>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 flex gap-3">
          <span className="text-2xl">📄</span>
          <div>
            <p className="text-sm font-bold text-slate-800 mb-1">Via arquivo OFX</p>
            <p className="text-sm text-slate-500">O usuário exporta o extrato no internet banking e importa no sistema. Rápido, sem redigitação.</p>
          </div>
        </div>
      </div>

      <h2>Três formas de conciliar cada lançamento</h2>

      <h3>1. Lançamento identificado — confirmar com um clique</h3>

      <p>
        Quando o E9 encontra uma movimentação já registrada com o mesmo valor e data compatível, ele marca como <strong>identificado</strong> — destaque visual em verde. Um clique confirma. Sem digitação, sem busca.
      </p>

      <h3>2. Atalho de nova movimentação — registrar e conciliar de uma vez</h3>

      <p>
        Para lançamentos sem correspondência no sistema — tarifa, despesa paga direto no banco, recebimento avulso — o sistema abre um formulário já pré-preenchido com conta, data e descrição do extrato. O usuário define só a classificação e confirma. O E9 cria a movimentação e concilia em um passo.
      </p>

      <figure className="not-prose my-8 rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-50">
        <Image
          src={imgNovaMov}
          alt="Atalho de nova movimentação pré-preenchido no E9 Gestão"
          className="w-full"
        />
        <figcaption className="text-xs text-slate-400 text-center py-3 border-t border-slate-100 px-4">
          Formulário pré-preenchido com dados do extrato — o usuário define apenas a classificação
        </figcaption>
      </figure>

      <h3>3. Vincular movimentação existente</h3>

      <p>
        Quando a movimentação já está no sistema mas o cruzamento automático não pegou — datas ligeiramente diferentes, centavos divergentes — o usuário busca manualmente. O sistema já filtra pelo <strong>valor exato do lançamento</strong> e por período (padrão: 7 dias anteriores). O usuário seleciona e concilia.
      </p>

      <h2>Ações em lote: para quem tem volume</h2>

      <h3>Selecionar todos + Conciliar identificados</h3>

      <p>
        Seleciona tudo, aciona <strong>"Conciliar identificados"</strong>. O sistema processa de uma vez todos os lançamentos com correspondência automática. Em operações rotineiras, isso resolve a maior parte do dia com dois cliques.
      </p>

      <figure className="not-prose my-8 rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-50">
        <Image
          src={imgConciliarIdentificados}
          alt="Ação em lote Conciliar identificados no E9 Gestão"
          className="w-full"
        />
        <figcaption className="text-xs text-slate-400 text-center py-3 border-t border-slate-100 px-4">
          Lançamentos identificados automaticamente processados em lote — o restante fica pendente para ação manual
        </figcaption>
      </figure>

      <h3>Ignorar lançamentos em lote</h3>

      <p>
        O banco às vezes reenviar entradas já conciliadas, ou registrar movimentações internas para cálculo de rendimento automático — créditos e débitos que se anulam e não representam fluxo real. Identificar e ignorar esses casos um a um é trabalhoso. O E9 permite ignorar o grupo em lote, com histórico e opção de desfazer.
      </p>

      <h3>Sugestões Avançadas</h3>

      <p>
        Para lançamentos repetitivos com a mesma descrição — mensalidades, folha, repasses — o sistema agrupa automaticamente e oferece dois modos:
      </p>

      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-bold text-[#005792] uppercase tracking-wider mb-2">Mesmo valor</p>
          <p className="text-sm text-slate-600">Agrupa lançamentos com mesma descrição e mesmo valor. A classificação é definida uma vez e aplicada para todo o grupo.</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-bold text-[#005792] uppercase tracking-wider mb-2">Valores diferentes</p>
          <p className="text-sm text-slate-600">Mesma lógica para lançamentos com a mesma origem mas valores variados — útil para folha com variações ou cobranças com juros.</p>
        </div>
      </div>

      <h3>Múltiplos N×N</h3>

      <p>
        Imagine que um cliente devia <strong>R$ 1.000</strong> por uma venda e, no dia do pagamento, fez dois PIX separados: <strong>R$ 400</strong> e <strong>R$ 600</strong>. No extrato aparecem dois lançamentos. No sistema, uma única movimentação de R$ 1.000.
      </p>

      <div className="not-prose my-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-5">Exemplo — dois pagamentos para uma venda</p>
        <div className="flex flex-col sm:flex-row items-stretch gap-4">

          <div className="flex-1">
            <p className="text-xs font-bold text-[#bb0909] uppercase tracking-wider mb-2">Extrato bancário</p>
            <div className="space-y-2">
              <div className="rounded-xl bg-white border border-slate-200 px-4 py-3 flex justify-between items-center">
                <div>
                  <p className="text-sm font-semibold text-slate-800">PIX recebido</p>
                  <p className="text-xs text-slate-400">12/05/2026</p>
                </div>
                <span className="text-sm font-bold text-emerald-600">+ R$ 400,00</span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 px-4 py-3 flex justify-between items-center">
                <div>
                  <p className="text-sm font-semibold text-slate-800">PIX recebido</p>
                  <p className="text-xs text-slate-400">12/05/2026</p>
                </div>
                <span className="text-sm font-bold text-emerald-600">+ R$ 600,00</span>
              </div>
            </div>
            <div className="mt-2 text-right text-xs font-semibold text-slate-500">Total: R$ 1.000,00</div>
          </div>

          <div className="flex items-center justify-center">
            <div className="flex flex-col items-center gap-1">
              <div className="w-9 h-9 rounded-full bg-[#005792] flex items-center justify-center shadow">
                <span className="text-white text-sm font-black">=</span>
              </div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">N×N</span>
            </div>
          </div>

          <div className="flex-1">
            <p className="text-xs font-bold text-[#005792] uppercase tracking-wider mb-2">Lançamento no sistema</p>
            <div className="rounded-xl bg-white border border-[#005792]/30 px-4 py-5 flex justify-between items-center">
              <div>
                <p className="text-sm font-semibold text-slate-800">Venda — Cliente XYZ</p>
                <p className="text-xs text-slate-400">Pedido #1234</p>
              </div>
              <span className="text-sm font-bold text-emerald-600">R$ 1.000,00</span>
            </div>
            <div className="mt-2 text-right text-xs font-semibold text-slate-500">Total: R$ 1.000,00</div>
          </div>

        </div>
        <p className="text-xs text-slate-400 mt-5 text-center">
          O sistema valida que os totais batem — e concilia os dois lançamentos do extrato com a movimentação do sistema em um único passo.
        </p>
      </div>

      <figure className="not-prose my-8 rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-50">
        <Image
          src={imgMultiplos}
          alt="Conciliação múltipla N×N no E9 Gestão"
          className="w-full"
        />
        <figcaption className="text-xs text-slate-400 text-center py-3 border-t border-slate-100 px-4">
          Modo N×N — múltiplos lançamentos do extrato vinculados a uma movimentação do sistema
        </figcaption>
      </figure>

      <h2>Mais dois recursos que poupam trabalho manual</h2>

      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 flex gap-3">
          <span className="text-2xl">📅</span>
          <div>
            <p className="text-sm font-bold text-slate-800 mb-1">Pagamentos agendados</p>
            <p className="text-sm text-slate-500">Ordens de pagamento enviadas ao banco aparecem na tela de conciliação. Quando o débito entra no extrato, o vínculo já está pronto para confirmar.</p>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 flex gap-3">
          <span className="text-2xl">📈</span>
          <div>
            <p className="text-sm font-bold text-slate-800 mb-1">Rendimento automático</p>
            <p className="text-sm text-slate-500">Para contas remuneradas, o sistema verifica e registra o rendimento do mês ao abrir a tela — sem lançamento manual.</p>
          </div>
        </div>
      </div>

      {/* Fechamento: conexão com DRE */}
      <h2>Conciliação em dia fecha o ciclo da DRE em tempo real</h2>

      <p>
        A classificação contábil dinâmica — descrita no post anterior — garante que cada lançamento registrado no sistema já carregue sua conta contábil. Mas se a conciliação bancária atrasa, entradas e saídas que aconteceram no banco ficam de fora do sistema por dias.
      </p>

      <div className="not-prose my-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-4">Com os dois funcionando juntos</p>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-emerald-500 font-black text-lg leading-none">✓</span>
            <p className="text-sm text-emerald-800">Cada operação já entra classificada — sem reclassificação posterior</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-emerald-500 font-black text-lg leading-none">✓</span>
            <p className="text-sm text-emerald-800">Cada lançamento bancário é cruzado e confirmado no mesmo dia</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-emerald-500 font-black text-lg leading-none">✓</span>
            <p className="text-sm text-emerald-800">A DRE reflete o que realmente aconteceu — banco e sistema alinhados</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-emerald-500 font-black text-lg leading-none">✓</span>
            <p className="text-sm text-emerald-800">O gestor abre o resultado do mês a qualquer momento — sem esperar o fechamento</p>
          </div>
        </div>
      </div>

      <p>
        Conciliação bancária manual é um risco disfarçado de processo. Erros passam, divergências ficam abertas, e o gestor perde tempo que poderia ir para análise de resultado.
      </p>

      <p>
        O E9 Gestão sugere o cruzamento, oferece atalhos para os casos que precisam de ação humana e mantém tudo dentro do mesmo sistema que processa movimentações financeiras, fiscal e contabilidade. Se a sua empresa ainda faz isso no braço, vale ver como funciona na prática.
      </p>

      <p>
        Antes da conciliação, a compra começa na nota: veja a{" "}
        <Link href="/blog/09-captura-automatica-nfe-nfse">captura de NF-e e NFS-e e a manifestação do destinatário</Link>.
      </p>
    </BlogPostLayout>
  );
}
