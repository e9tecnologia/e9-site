import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlogPostLayout from "@/components/BlogPostLayout";
import imgContasReceber from "./contas-a-receber.png";

export const metadata: Metadata = {
  title: "Cobrança recorrente no E9 Gestão: geração em lote, baixa automática e controle de inadimplência — E9 Blog",
  description: "Empresas com muitos clientes recorrentes perdem horas emitindo cobranças manualmente e sem visibilidade de quem pagou. Veja como o E9 Gestão automatiza esse processo do início ao fim.",
  alternates: { canonical: "https://e9.com.br/blog/03-cobranca-recorrente-e9-gestao" },
  openGraph: {
    images: [{ url: "https://e9.com.br/og-image.png", width: 1200, height: 630 }],
  },
};

export default function Post() {
  return (
    <BlogPostLayout
      titulo="Cobrança recorrente no E9 Gestão: geração em lote, baixa automática e controle de inadimplência"
      tag="Gestão Financeira"
      data="2026-05-21"
      leitura="7 min"
      slug="03-cobranca-recorrente-e9-gestao"
      autor="Raphael Calazans"
      resumo="Empresas com muitos clientes recorrentes perdem horas emitindo cobranças manualmente e ainda ficam sem visibilidade real de quem pagou. O E9 Gestão automatiza a geração em lote, a baixa e o acompanhamento de inadimplência — tudo integrado ao financeiro."
    >

      {/* Gancho com posts anteriores */}
      <div className="not-prose my-2 rounded-2xl border border-[#ffcb05]/40 bg-amber-50 p-5 flex gap-4 items-start">
        <span className="text-2xl mt-0.5">💡</span>
        <div>
          <p className="text-sm font-bold text-amber-800 mb-1">Parte da série: financeiro integrado</p>
          <p className="text-sm text-amber-700">
            Já mostramos como{" "}
            <Link href="/blog/01-dre-desatualizada" className="underline font-semibold hover:text-amber-900">
              a classificação contábil mantém a DRE atualizada
            </Link>{" "}
            e como{" "}
            <Link href="/blog/02-conciliacao-bancaria-e9-gestao" className="underline font-semibold hover:text-amber-900">
              a conciliação bancária garante que o banco e o sistema estejam alinhados
            </Link>
            . Mas há uma terceira peça: a receita precisa entrar no tempo certo. E isso começa com cobrança funcionando.
          </p>
        </div>
      </div>

      <p>
        Uma escola com 800 alunos. Uma empresa de serviços com 400 contratos mensais. Um condomínio com 200 unidades. Para esses negócios, emitir boleto não é uma tarefa — é uma operação recorrente que consome dias do financeiro e, quando feita manualmente, escapa por todos os lados.
      </p>

      <p>
        O E9 Gestão foi construído para resolver esse ciclo de ponta a ponta: da geração em lote até a baixa automática, passando pelo controle de inadimplência.
      </p>

      {/* Ciclo da cobrança */}
      <div className="not-prose my-10">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-5 text-center">O ciclo completo de cobrança recorrente</p>
        <div className="flex flex-col sm:flex-row items-center gap-2">

          <div className="flex-1 rounded-2xl bg-slate-100 border border-slate-200 px-4 py-4 text-center">
            <div className="text-2xl mb-2">📋</div>
            <p className="text-xs font-bold text-slate-700 uppercase tracking-wide">Geração em lote</p>
            <p className="text-xs text-slate-500 mt-1">Cobranças de todos os clientes geradas de uma vez</p>
          </div>

          <span className="text-slate-300 font-bold text-xl hidden sm:block">→</span>

          <div className="flex-1 rounded-2xl bg-amber-50 border border-[#ffcb05]/40 px-4 py-4 text-center">
            <div className="text-2xl mb-2">📨</div>
            <p className="text-xs font-bold text-amber-700 uppercase tracking-wide">Envio automático</p>
            <p className="text-xs text-amber-600 mt-1">Por e-mail ou WhatsApp, para cada cliente</p>
          </div>

          <span className="text-slate-300 font-bold text-xl hidden sm:block">→</span>

          <div className="flex-1 rounded-2xl bg-blue-50 border border-[#005792]/20 px-4 py-4 text-center">
            <div className="text-2xl mb-2">✅</div>
            <p className="text-xs font-bold text-[#005792] uppercase tracking-wide">Baixa automática</p>
            <p className="text-xs text-blue-600 mt-1">Pagamentos confirmados direto pelo banco</p>
          </div>

          <span className="text-slate-300 font-bold text-xl hidden sm:block">→</span>

          <div className="flex-1 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-4 text-center">
            <div className="text-2xl mb-2">📊</div>
            <p className="text-xs font-bold text-emerald-700 uppercase tracking-wide">DRE atualizada</p>
            <p className="text-xs text-emerald-600 mt-1">Receita refletida em tempo real</p>
          </div>

        </div>
      </div>

      <h2>O problema com cobrança manual</h2>

      <p>
        Quando a cobrança é feita manualmente — um boleto por vez, controle em planilha, envio por WhatsApp — o que parece "processo" é na verdade uma série de pontos de falha:
      </p>

      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
        <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
          <p className="text-xs font-bold text-red-500 uppercase tracking-wider mb-2">Cliente esquecido</p>
          <p className="text-sm text-red-700">Um nome que saiu da lista por erro. A cobrança não vai. O mês fecha sem aquela receita — e ninguém percebe até o próximo.</p>
        </div>
        <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
          <p className="text-xs font-bold text-red-500 uppercase tracking-wider mb-2">Baixa que não aconteceu</p>
          <p className="text-sm text-red-700">Cliente pagou, mas o sistema não sabe. Ele continua aparecendo como inadimplente. O financeiro perde tempo investigando o que já foi resolvido.</p>
        </div>
        <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
          <p className="text-xs font-bold text-red-500 uppercase tracking-wider mb-2">Inadimplência invisível</p>
          <p className="text-sm text-red-700">Sem visão consolidada, o gestor não sabe quanto deixou de entrar. A decisão de cobrar ou parcelar é tomada no escuro.</p>
        </div>
        <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
          <p className="text-xs font-bold text-red-500 uppercase tracking-wider mb-2">Dias perdidos por mês</p>
          <p className="text-sm text-red-700">Para uma empresa com 300 clientes, emitir, enviar, checar e baixar cobranças manualmente consome entre 2 e 4 dias do financeiro todo mês.</p>
        </div>
      </div>

      <h2>Geração de cobranças em lote</h2>

      <p>
        No E9 Gestão, a geração de cobranças recorrentes parte de um cadastro de contratos — cada cliente tem seu valor, vencimento e forma de pagamento definidos uma única vez. Na virada do mês, o usuário seleciona o grupo de clientes e aciona a geração em lote.
      </p>

      <p>
        O sistema cria todas as cobranças de uma vez: boleto bancário, PIX com vencimento ou link de pagamento, conforme configurado para cada cliente. O que levava horas passa a levar minutos — e sem o risco de esquecer ninguém.
      </p>

      <div className="not-prose rounded-2xl border border-slate-200 bg-slate-50 p-6 my-8">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-5">O que é definido uma vez e reutilizado todo mês</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl bg-white border border-slate-200 p-4 text-center">
            <p className="text-2xl mb-2">🗓️</p>
            <p className="text-sm font-bold text-slate-800">Vencimento</p>
            <p className="text-xs text-slate-500 mt-1">Dia fixo ou dias após a emissão</p>
          </div>
          <div className="rounded-xl bg-white border border-slate-200 p-4 text-center">
            <p className="text-2xl mb-2">🏷️</p>
            <p className="text-sm font-bold text-slate-800">Classificação contábil</p>
            <p className="text-xs text-slate-500 mt-1">Já atribuída — cada receita entra classificada na DRE</p>
          </div>
          <div className="rounded-xl bg-white border border-slate-200 p-4 text-center">
            <p className="text-2xl mb-2">💳</p>
            <p className="text-sm font-bold text-slate-800">Forma de pagamento</p>
            <p className="text-xs text-slate-500 mt-1">Definida por cliente — gerada junto com a cobrança</p>
          </div>
        </div>
      </div>

      <p>
        Cada cobrança pode ser gerada na forma de pagamento que o cliente usa — sem processos separados para cada meio:
      </p>

      <div className="not-prose grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
        <div className="rounded-2xl border border-[#005792]/20 bg-blue-50 p-5 flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#005792] flex items-center justify-center text-2xl shadow-sm">
            🏦
          </div>
          <div>
            <p className="text-sm font-bold text-[#005792] mb-1">Boleto bancário</p>
            <p className="text-xs text-blue-700">Gerado e registrado direto no banco. A baixa entra automaticamente quando o cliente paga.</p>
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center text-2xl shadow-sm">
            📱
          </div>
          <div>
            <p className="text-sm font-bold text-emerald-700 mb-1">PIX com QR Code</p>
            <p className="text-xs text-emerald-700">QR Code estático ou dinâmico com vencimento e valor fixo. Pagamento confirmado em segundos, baixa automática.</p>
          </div>
        </div>

        <div className="rounded-2xl border border-violet-200 bg-violet-50 p-5 flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-violet-600 flex items-center justify-center text-2xl shadow-sm">
            💳
          </div>
          <div>
            <p className="text-sm font-bold text-violet-700 mb-1">Link de cartão de crédito</p>
            <p className="text-xs text-violet-700">Link de pagamento enviado ao cliente. Ele escolhe o número de parcelas e paga com o cartão — sem maquininha.</p>
          </div>
        </div>
      </div>

      <h2>Envio direto para o cliente</h2>

      <p>
        Gerar a cobrança é só metade do trabalho — ela precisa chegar ao cliente. O E9 Gestão envia automaticamente pelo canal que cada cliente usa:
      </p>

      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 flex gap-4 items-start">
          <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center text-2xl flex-shrink-0">
            ✉️
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800 mb-1">E-mail</p>
            <p className="text-sm text-slate-500">Cobrança enviada com boleto, QR Code ou link de pagamento em anexo. O cliente abre, visualiza e paga sem precisar ligar para a empresa.</p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 flex gap-4 items-start">
          <div className="w-11 h-11 rounded-xl bg-emerald-100 flex items-center justify-center text-2xl flex-shrink-0">
            💬
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800 mb-1">WhatsApp</p>
            <p className="text-sm text-slate-500">Mensagem enviada diretamente no número do cliente com o link de pagamento. Canal com maior taxa de abertura — funciona especialmente bem para cobranças em atraso.</p>
          </div>
        </div>
      </div>

      <p>
        O envio acontece no momento da geração — sem que ninguém precise entrar em contato manualmente com cada cliente. Para reenvios e lembretes de vencimento, o processo é o mesmo: seleciona o grupo, dispara.
      </p>

      <h2>Baixa automática via integração bancária</h2>

      <p>
        Quando um cliente paga, o banco registra a entrada. Se a empresa opera com integração bancária ativa — Itaú, Bradesco, Sicoob, Banco do Brasil ou Inter — o E9 Gestão cruza o pagamento recebido com a cobrança correspondente e faz a baixa sem intervenção manual.
      </p>

      <p>
        Para boletos, a confirmação de pagamento vem direto do banco, com o valor, a data e o cliente identificados. Para PIX com QR Code gerado pelo sistema, o vínculo já existe no momento da criação — o pagamento entra direto na cobrança certa.
      </p>

      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
        <div className="rounded-2xl border border-[#005792]/20 bg-blue-50 p-5 flex gap-3">
          <span className="text-2xl">⚡</span>
          <div>
            <p className="text-sm font-bold text-[#005792] mb-1">Sem baixa manual</p>
            <p className="text-sm text-blue-700">O pagamento entra no banco e o sistema já sabe. Nenhum colaborador precisa checar extrato para marcar quem pagou.</p>
          </div>
        </div>
        <div className="rounded-2xl border border-[#005792]/20 bg-blue-50 p-5 flex gap-3">
          <span className="text-2xl">🔗</span>
          <div>
            <p className="text-sm font-bold text-[#005792] mb-1">Integrado ao financeiro</p>
            <p className="text-sm text-blue-700">Cada baixa gera uma movimentação financeira já classificada. A DRE atualiza no mesmo momento.</p>
          </div>
        </div>
      </div>

      <h2>Controle de inadimplência</h2>

      <p>
        O que não foi pago aparece separado — com clareza. O E9 Gestão mantém uma visão consolidada de inadimplência: quem está em atraso, há quantos dias, qual o valor em aberto.
      </p>

      <p>
        Essa visibilidade muda a dinâmica do financeiro. Em vez de descobrir no fechamento que faltou receita, o gestor vê a inadimplência em tempo real e pode agir antes: reenviar o boleto, oferecer renegociação ou escalar para cobrança.
      </p>

      <figure className="not-prose my-8 rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-50">
        <Image
          src={imgContasReceber}
          alt="Tela de Contas a Receber no E9 Gestão — visão consolidada com títulos vencidos, a cobrar e liquidados"
          className="w-full"
        />
        <figcaption className="text-xs text-slate-400 text-center py-3 border-t border-slate-100 px-4">
          Contas a Receber no E9 Gestão — painéis de valor total, vencido e a receber no topo; listagem com status por título (vencido, a cobrar, liquidado) e acesso direto ao boleto de cada cliente
        </figcaption>
      </figure>

      <h2>NFS-e vinculada à cobrança</h2>

      <p>
        Para empresas de serviço que precisam emitir nota fiscal junto com a cobrança, o E9 Gestão integra os dois no mesmo fluxo. A NFS-e é gerada no momento da emissão da cobrança — sem abrir outro sistema, sem exportar planilha para o contador, sem processo paralelo.
      </p>

      <p>
        O cliente recebe boleto e nota fiscal juntos. O financeiro não precisa controlar os dois separadamente.
      </p>

      <div className="not-prose rounded-2xl border border-emerald-200 bg-emerald-50 p-5 my-6 flex gap-4 items-start">
        <span className="text-2xl mt-0.5">📌</span>
        <div>
          <p className="text-sm font-bold text-emerald-800 mb-1">Exemplo: escola com 800 alunos</p>
          <p className="text-sm text-emerald-700">
            No início de cada mês: geração em lote de 800 cobranças, emissão de 800 NFS-e, envio automático para cada responsável. Baixas entrando ao longo do mês conforme cada pagamento é confirmado no banco. Relatório de inadimplência atualizado em tempo real para o gestor financeiro.
          </p>
        </div>
      </div>

      <h2>O que muda na prática</h2>

      <p>
        Com cobrança automatizada, o financeiro para de ser operação e começa a ser gestão. O colaborador que passava 3 dias emitindo boletos começa a usar esse tempo para analisar inadimplência, conversar com clientes estratégicos e apoiar decisões.
      </p>

      <div className="not-prose my-8 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <p className="text-xs font-bold text-red-400 uppercase tracking-wider mb-3">Antes — cobrança manual</p>
            <div className="space-y-2">
              {[
                "2 a 4 dias por mês emitindo cobranças",
                "Baixas feitas manualmente após checar extrato",
                "Inadimplência descoberta no fechamento",
                "NFS-e emitida em sistema separado",
                "DRE atrasada porque a receita não estava baixada",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <span className="text-red-400 font-bold mt-0.5 flex-shrink-0">✗</span>
                  <p className="text-sm text-slate-600">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-emerald-500 uppercase tracking-wider mb-3">Depois — cobrança automatizada</p>
            <div className="space-y-2">
              {[
                "Geração em lote em minutos",
                "Boleto, PIX ou link de cartão — por cliente",
                "Baixas automáticas via integração bancária",
                "Inadimplência visível em tempo real",
                "DRE atualizada conforme os pagamentos entram",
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

      <p>
        Cobrança manual não é só ineficiente — é um risco para a receita. Clientes que deveriam pagar passam meses sem ser cobrados, inadimplência cresce sem que ninguém perceba, e a DRE reflete uma realidade parcial.
      </p>

      <p>
        O E9 Gestão fecha esse ciclo: da geração à baixa, do controle de inadimplência à nota fiscal, tudo dentro do mesmo sistema que já processa o financeiro, o fiscal e a contabilidade. Se a sua empresa ainda faz isso no braço, vale ver como funciona na prática.
      </p>

    </BlogPostLayout>
  );
}
