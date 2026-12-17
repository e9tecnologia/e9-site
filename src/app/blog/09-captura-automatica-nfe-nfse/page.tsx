import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlogPostLayout from "@/components/BlogPostLayout";
import imgLista from "./01-lista.jpg";
import imgCanceladas from "./02-canceladas.jpg";
import imgMenu from "./03-menu-manifestar.jpg";
import imgEntrada from "./04-entrada-lista.jpg";
import imgPercurso from "./percurso-captura-manifestacao.gif";

export const metadata: Metadata = {
  title: "Captura de NF-e e NFS-e e manifestação | E9 Gestão",
  description:
    "NF-e e NFS-e emitidas contra o seu CNPJ, cancelamento e manifestação do destinatário (inclusive desconhecer a nota) no E9 Gestão. Veja como funciona.",
  alternates: { canonical: "https://e9.com.br/blog/09-captura-automatica-nfe-nfse" },
  openGraph: {
    images: [{ url: "https://e9.com.br/og-image.png", width: 1200, height: 630 }],
  },
};

function E9() {
  return <span className="font-extrabold text-[#005792] whitespace-nowrap">E9 Gestão</span>;
}

function Tela({
  src,
  alt,
  legenda,
  unoptimized,
}: {
  src: typeof imgLista;
  alt: string;
  legenda: string;
  unoptimized?: boolean;
}) {
  return (
    <figure className="not-prose my-8 rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-50 lg:-mx-28">
      <Image src={src} alt={alt} className="w-full" unoptimized={unoptimized} />
      <figcaption className="text-xs text-slate-400 text-center py-3 border-t border-slate-100 px-4">
        {legenda}
      </figcaption>
    </figure>
  );
}

function Nota({ children, tom = "amber" }: { children: React.ReactNode; tom?: "amber" | "violet" }) {
  const cls =
    tom === "violet"
      ? "border-violet-300 bg-violet-50 text-violet-900"
      : "border-[#ffcb05]/50 bg-amber-50 text-amber-900";
  return <div className={`not-prose my-8 rounded-2xl border p-5 text-sm leading-relaxed ${cls}`}>{children}</div>;
}

function Faq({ pergunta, children, aberto }: { pergunta: React.ReactNode; children: React.ReactNode; aberto?: boolean }) {
  return (
    <details open={aberto} className="not-prose group border-b border-slate-200 py-4">
      <summary className="cursor-pointer list-none font-bold text-slate-800 flex justify-between gap-4">
        <span>{pergunta}</span>
        <span className="text-[#005792] transition-transform group-open:rotate-45">+</span>
      </summary>
      <p className="mt-3 text-sm text-slate-600 leading-relaxed">{children}</p>
    </details>
  );
}

export default function Post() {
  return (
    <BlogPostLayout
      titulo="NF-e e NFS-e recebidas: captura automática, cancelamento e manifestação do destinatário"
      tag="Gestão Fiscal"
      data="2026-12-17"
      leitura="9 min"
      slug="09-captura-automatica-nfe-nfse"
      autor="Raphael Calazans"
      resumo="As notas emitidas contra o CNPJ da sua empresa chegam por e-mail, por portal de prefeitura, ou não chegam. Veja como o E9 Gestão captura a NF-e e a NFS-e, mostra a situação de cada uma (inclusive a cancelada) e permite responder à SEFAZ sobre a NF-e, até dizer que não reconhece a operação."
    >
      {/* Gancho com a série */}
      <div className="not-prose my-2 rounded-2xl border border-[#ffcb05]/40 bg-amber-50 p-5 flex gap-4 items-start">
        <span className="text-2xl mt-0.5">💡</span>
        <div>
          <p className="text-sm font-bold text-amber-800 mb-1">Parte da série: financeiro e fiscal integrados</p>
          <p className="text-sm text-amber-700">
            Antes, mostramos como{" "}
            <Link href="/blog/01-dre-desatualizada" className="underline font-semibold hover:text-amber-900">
              manter a DRE atualizada
            </Link>{" "}
            e como{" "}
            <Link href="/blog/02-conciliacao-bancaria-e9-gestao" className="underline font-semibold hover:text-amber-900">
              conciliar o banco
            </Link>
            . Aqui, o que vem antes dos dois: a nota de compra que entra no sistema.
          </p>
        </div>
      </div>

      <p>
        Toda compra da empresa deixa um rastro fiscal: uma nota emitida pelo fornecedor <strong>contra o CNPJ de quem comprou</strong>. Em tese, o fornecedor manda o arquivo e o comprador dá entrada. Na prática, a rotina é outra: o XML chega por e-mail para quem não deveria, a nota de serviço fica no portal de uma prefeitura que ninguém abre, e a nota que o fornecedor errou e cancelou continua no controle como se valesse.
      </p>
      <p>
        O problema não é a nota que você conhece. É a que chega <strong>sem ninguém perceber</strong>, ou a que muda depois que você já usou.
      </p>

      <Tela
        src={imgLista}
        alt="Lista de NF-e recebidas no E9 Gestão, com manifestação, emissão, número, empresa, valor, XML e DANFE"
        legenda="Notas emitidas contra o CNPJ da empresa, capturadas pelo sistema: manifestação, emissão, valor, XML e DANFE na mesma lista (dados fictícios)"
      />

      <h2>NF-e e NFS-e: duas notas, dois caminhos</h2>
      <p>Quem compra mercadoria e contrata serviço recebe os dois tipos de nota, e cada uma fica registrada num lugar diferente.</p>

      <div className="not-prose my-8 overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-500">
              <th className="p-3"></th>
              <th className="p-3">NF-e</th>
              <th className="p-3">NFS-e</th>
            </tr>
          </thead>
          <tbody className="text-slate-600 align-top">
            <tr className="border-t border-slate-100">
              <td className="p-3 font-bold text-slate-800">O que é</td>
              <td className="p-3">Nota fiscal eletrônica de <strong>produto</strong> (mercadoria)</td>
              <td className="p-3">Nota fiscal eletrônica de <strong>serviço</strong></td>
            </tr>
            <tr className="border-t border-slate-100">
              <td className="p-3 font-bold text-slate-800">Onde fica registrada</td>
              <td className="p-3">Ambiente nacional da NF-e (SEFAZ)</td>
              <td className="p-3">Ambiente de Dados Nacional (ADN) da NFS-e e, em parte dos municípios, sistemas próprios da prefeitura</td>
            </tr>
            <tr className="border-t border-slate-100">
              <td className="p-3 font-bold text-slate-800">Como o comprador costuma saber</td>
              <td className="p-3">E-mail do fornecedor com o XML, ou consulta à SEFAZ</td>
              <td className="p-3">E-mail, portal da prefeitura ou consulta ao ambiente nacional</td>
            </tr>
            <tr className="border-t border-slate-100">
              <td className="p-3 font-bold text-slate-800">Padrão</td>
              <td className="p-3">Único em todo o país</td>
              <td className="p-3">Padrão nacional, com adesão dos municípios em curso: alguns usam o emissor nacional, outros um sistema próprio integrado ao ADN</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Quem mantém um controle para produto e outro para serviço acaba com notas fora do sistema e contas pagas sem conferência. O ideal é que as duas caiam <strong>no mesmo lugar</strong>.
      </p>

      <h2>Captura automática: a nota entra sem ninguém digitar</h2>
      <p>
        No <E9 />, a captura (o download) das NF-e e das NFS-e emitidas contra o CNPJ da empresa é <strong>automática</strong>: o sistema busca nos ambientes nacionais as notas emitidas contra o seu CNPJ, e elas aparecem na lista, cada uma no seu padrão. Para as notas emitidas contra o seu CNPJ, ninguém precisa pedir o XML ao fornecedor nem entrar em portal de prefeitura para achar a nota. Para a NFS-e, vale o que o ambiente nacional disponibiliza, e isso <strong>depende do município</strong>. Na NF-e há manifestação; na NFS-e, o sistema <strong>acompanha a situação da nota</strong> (regular ou cancelada), sem ação ativa.
      </p>

      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-red-500 mb-3">Esperando o fornecedor</p>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>✗ A mercadoria chega, a nota não</li>
            <li>✗ Alguém pede o XML por e-mail ou telefone</li>
            <li>✗ A nota de serviço fica no portal da prefeitura</li>
            <li>✗ A nota emitida contra o CNPJ sem ninguém saber passa batido</li>
          </ul>
        </div>
        <div className="rounded-2xl border-2 border-[#005792] bg-blue-50 p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-[#005792] mb-3">Captura automática no E9 Gestão</p>
          <ul className="space-y-2 text-sm text-slate-700">
            <li>✓ A nota é emitida contra o CNPJ e aparece na lista</li>
            <li>✓ NF-e e NFS-e no mesmo lugar</li>
            <li>✓ XML e DANFE da NF-e na própria tela</li>
            <li>✓ A nota inesperada também aparece, e dá para decidir o que fazer</li>
          </ul>
        </div>
      </div>

      <h3>Como a conexão é feita</h3>
      <p>
        A busca usa o <strong>certificado digital A1</strong> da empresa. No <E9 />, o certificado é enviado <strong>uma única vez</strong> ao sistema e pode ser usado de qualquer lugar, sem depender de token ou cartão ligado ao computador de alguém.
      </p>

      <h2>Quando a nota é cancelada depois</h2>
      <p>
        Uma nota de compra nasce como um fato: a mercadoria chegou, a entrada foi lançada, o estoque subiu e a conta foi para o contas a pagar. O que quase ninguém acompanha é o que acontece com a nota <strong>depois</strong>.
      </p>

      <div className="not-prose my-8 divide-y divide-dashed divide-slate-200 border-y border-dashed border-slate-200">
        <div className="flex gap-6 py-3 text-sm">
          <b className="w-28 shrink-0 text-xs uppercase tracking-wider text-[#005792]">Dia 8</b>
          <span className="text-slate-600">A nota chega. A entrada é lançada: estoque e conta a pagar.</span>
        </div>
        <div className="flex gap-6 py-3 text-sm">
          <b className="w-28 shrink-0 text-xs uppercase tracking-wider text-[#005792]">Dia 8 (tarde)</b>
          <span className="text-slate-600">O fornecedor percebe um erro e cancela a nota no mesmo dia, dentro do prazo curto de cancelamento.</span>
        </div>
        <div className="flex gap-6 py-3 text-sm">
          <b className="w-28 shrink-0 text-xs uppercase tracking-wider text-red-600">Dia 15</b>
          <span className="text-slate-700">Se ninguém conferiu a situação, o financeiro paga a conta como se a nota ainda valesse.</span>
        </div>
      </div>

      <p>
        O exemplo é fictício, mas o mecanismo é comum: o cancelamento é registrado no ambiente fiscal e só chega até você se o fornecedor avisar ou se alguém for olhar. Em geral, o cancelamento da NF-e só é aceito dentro de um prazo curto, definido na legislação e contado da autorização; depois disso, o fornecedor depende de um procedimento previsto na UF ou de outros documentos fiscais, conforme o caso. Por isso vale olhar tanto a nota cancelada quanto as notas novas que corrigem a anterior. No <E9 />, a lista de NF-e recebidas tem filtro de <strong>situação (Aprovado ou Cancelado)</strong> e o cancelamento também é identificado: a nota aparece como cancelada, e você decide o que fazer com a entrada e com a conta a pagar.
      </p>

      <Tela
        src={imgCanceladas}
        alt="Lista de NF-e recebidas filtrada por situação Cancelado, com as notas marcadas como canceladas"
        legenda={'Filtro "Situação: Cancelado": as notas canceladas aparecem marcadas na coluna de manifestação (dados fictícios)'}
      />

      <Nota>
        <strong>O que fazer com uma entrada já lançada de uma nota cancelada</strong> (estornar, renegociar, pedir nova nota) é decisão da empresa e da contabilidade. O sistema mostra a situação; ele não decide por você.
      </Nota>

      <h3>E a NFS-e cancelada?</h3>
      <p>
        O <E9 /> também captura as NFS-e emitidas contra o CNPJ e <strong>acompanha a situação de cada uma</strong>: regular ou cancelada. É um acompanhamento, sem ação ativa na tela: não há manifestação para a NFS-e no sistema. O que está disponível para cada nota depende do município e do que o ambiente nacional já oferece. A regra de ouro é a mesma da NF-e: não pagar sem conferir a situação da nota.
      </p>

      <h2>Manifestação do destinatário: responder à SEFAZ sem sair da tela</h2>
      <p>
        Quando uma NF-e é emitida contra o seu CNPJ, o destinatário pode <strong>manifestar-se</strong>: informar à SEFAZ o que aconteceu com a operação do ponto de vista dele. São quatro respostas, e no <E9 /> elas ficam num único botão, <strong>MANIFESTAR</strong>, na lista de notas recebidas.
      </p>

      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
        <div className="rounded-2xl border border-slate-200 border-t-4 border-t-[#005792] bg-white p-5">
          <p className="font-black text-slate-900 mb-2">Ciência da emissão</p>
          <p className="text-sm text-slate-600 mb-3">Declaro que tomei conhecimento da nota. Não é uma resposta conclusiva: ainda é preciso concluir com um dos outros eventos.</p>
          <p className="text-xs text-[#005792]">Pode ser registrada automaticamente pelo sistema ou pelo botão, em várias notas de uma vez.</p>
        </div>
        <div className="rounded-2xl border border-slate-200 border-t-4 border-t-[#005792] bg-white p-5">
          <p className="font-black text-slate-900 mb-2">Confirmação da operação</p>
          <p className="text-sm text-slate-600 mb-3">A operação aconteceu como está na nota. Enquanto a Confirmação valer, o fornecedor não consegue cancelar a nota: confirme só o que você conferiu.</p>
          <p className="text-xs text-[#005792]">Pode ser feita em lote; confira antes.</p>
        </div>
        <div className="rounded-2xl border border-violet-200 border-t-4 border-t-violet-600 bg-violet-50 p-5">
          <p className="font-black text-slate-900 mb-2">Desconhecimento da operação</p>
          <p className="text-sm text-slate-600 mb-3">Declaro que <strong>não solicitei</strong> a operação descrita na nota, por exemplo uma nota emitida contra o seu CNPJ por engano ou uso indevido. O evento registra a sua declaração; não cancela a nota.</p>
          <p className="text-xs text-violet-700">O sistema pede confirmação antes de enviar.</p>
        </div>
        <div className="rounded-2xl border border-slate-200 border-t-4 border-t-[#005792] bg-white p-5">
          <p className="font-black text-slate-900 mb-2">Operação não realizada</p>
          <p className="text-sm text-slate-600 mb-3">Eu solicitei a operação, mas ela não se concretizou, por exemplo mercadoria recusada ou não entregue.</p>
          <p className="text-xs text-[#005792]">Pede justificativa (mínimo de 15 caracteres), uma nota por vez.</p>
        </div>
      </div>
      <p className="text-sm text-slate-500">
        Se a mercadoria já foi recebida e será devolvida, o procedimento costuma ser outro (nota de devolução). Fale com a contabilidade.
      </p>
      <p>
        Essas quatro respostas são da NF-e. Para a NFS-e, o <E9 /> acompanha a situação da nota, sem ação de manifestação.
      </p>

      <Tela
        src={imgMenu}
        alt="Menu MANIFESTAR aberto com as opções Ciência, Confirmar, Desconhecer e Não realizada"
        legenda="O botão MANIFESTAR reúne as quatro respostas, sobre as notas selecionadas na lista (dados fictícios)"
      />

      <h3>&quot;Não reconheço essa nota&quot;: como funciona o Desconhecimento</h3>
      <p>
        Imagine que aparece na lista uma NF-e de R$ 5.990,00 de um fornecedor que ninguém no financeiro conhece. Pode ser engano de quem digitou o CNPJ na emissão, pode ser uso indevido dos seus dados, ou pode ser uma compra feita por outro setor ou filial. <strong>O primeiro passo é conferir internamente</strong> (compras, outras filiais, quem assina contratos) antes de pagar ou dar entrada. Se ninguém reconhece a operação, o Desconhecimento é uma das providências possíveis: selecione a nota e use <strong>MANIFESTAR → Desconhecer</strong>, depois de conversar com a contabilidade.
      </p>

      <Nota tom="violet">
        <strong>É o evento mais sério dos quatro.</strong> O <E9 /> pede confirmação antes de enviar. Desconhecer é declarar à SEFAZ que a operação não foi solicitada por você. Se você solicitou a operação e ela não se concretizou, o caminho certo é <strong>Operação não realizada</strong>, não o desconhecimento. Confira antes de enviar: cada evento tem regras próprias de correção, que a sua contabilidade conhece.
      </Nota>

      <h3>O que acontece depois do clique</h3>
      <ol>
        <li>O <E9 /> <strong>registra</strong> a sua resposta e mostra a nota como &quot;aguardando envio à SEFAZ&quot;.</li>
        <li>Uma rotina do sistema envia o evento à SEFAZ com o certificado da empresa.</li>
        <li>Quando a SEFAZ responde, a nota passa a mostrar a manifestação, a data, o protocolo e o retorno recebido.</li>
      </ol>
      <p>
        Tudo fica no histórico da nota, inclusive a justificativa, quando o evento a exige. Quem for conferir depois vê o que foi respondido e quando a SEFAZ confirmou.
      </p>

      <h3>Prazo e silêncio também contam</h3>
      <p>
        Os eventos conclusivos (Confirmação, Desconhecimento e Operação não realizada) têm <strong>prazo definido na legislação</strong>, contado da autorização da nota, e a Ciência também tem regra própria. Em algumas operações e segmentos a manifestação é <strong>obrigatória</strong>. Se o prazo passa sem manifestação conclusiva, a operação é considerada ocorrida e produz os mesmos efeitos da Confirmação (regra nacional do Ajuste SINIEF 07/05, na redação dada pelo Ajuste SINIEF 14/2026, em vigor desde 1º de junho de 2026). Como a Confirmação impede o fornecedor de cancelar a nota, o silêncio também tem efeito. Os prazos mudaram recentemente: confirme os vigentes com a sua contabilidade.
      </p>
      <p>
        A Ciência também é o que libera o XML completo da nota: antes dela, o ambiente nacional entrega só um resumo. No <E9 />, a Ciência pode ser registrada <strong>automaticamente</strong> pelo sistema ou pelo botão <strong>MANIFESTAR → Ciência</strong>. Em regra, quem registra a Ciência fica obrigado a concluir depois com outro evento, dentro do prazo.
      </p>

      <Nota>
        <strong>Antes de manifestar, converse com a contabilidade.</strong> A manifestação é uma declaração à SEFAZ e pode ter efeitos fiscais, em especial o Desconhecimento. As regras e os prazos dependem da legislação e podem mudar; este artigo mostra como o sistema registra o evento, não orienta quando manifestar.
      </Nota>

      <h2>O que a reforma tributária tem a ver com isso</h2>
      <p>
        A reforma do consumo (CBS e IBS) exige que o crédito de quem compra esteja comprovado por <strong>documento fiscal eletrônico idôneo</strong> (Lei Complementar 214/2025, art. 47), e outras condições se aplicam. Por isso, ter as notas e saber a situação de cada uma pode ganhar relevância na apuração.
      </p>
      <p>
        O Ato Conjunto RFB/CGIBS nº 12, de 9 de dezembro de 2026, consolida as regras de emissão e utilização de 18 documentos fiscais eletrônicos no regime da CBS e do IBS, incluindo os registros de eventos associados aos documentos, como cancelamentos, confirmações de operações e ajustes. O ato foi assinado em 9 de dezembro de 2026 e publicado em 14 de dezembro. Ele prevê a uniformização nacional dos prazos de cancelamento de nove documentos, que só passa a valer em 1º de janeiro de 2028; até lá, para esses nove documentos, seguem os prazos atuais de cada um.
      </p>
      <p className="text-sm text-slate-500">
        Fontes: texto da LC 214/2025 e notícia do Comitê Gestor do IBS sobre o ato (cgibs.gov.br). Como isso afeta a sua empresa, converse com a sua contabilidade. Este artigo não trata de cálculo de crédito: o <E9 /> não calcula nem apura CBS e IBS.
      </p>

      <h2>Da nota capturada à entrada de compra</h2>
      <p>
        A nota capturada não fica parada na lista de recebidas: ela serve de base para a <strong>entrada de compra</strong>, sem digitar a nota de novo. Na tela de Entrada de Produto, as notas aparecem com o tipo <strong>baixa auto</strong>, ao lado de <strong>xml avulso</strong> e <strong>sem nota</strong>, e dá para filtrar por esse tipo, por fornecedor e por período. XML e DANFE abrem direto da lista.
      </p>

      <Tela
        src={imgEntrada}
        alt="Lista de Entrada de Produto no E9 Gestão com notas do tipo baixa auto, fornecedor, emissão, valor, XML e DANFE"
        legenda={'Entrada de Produto: notas de origem "baixa auto", com fornecedor, emissão, valor, XML e DANFE (dados fictícios)'}
      />

      <h2>Passo a passo no <E9 /></h2>
      <div className="not-prose my-8 divide-y divide-dashed divide-slate-200 border-y border-dashed border-slate-200">
        {[
          ["1 · Lista", "As notas emitidas contra o CNPJ aparecem com emissão, fornecedor, valor e situação."],
          ["2 · Filtro", "Filtre por notas aprovadas ou canceladas e por período de emissão."],
          ["3 · Arquivos", "Abra o XML e o DANFE pela própria tela."],
          ["4 · Manifestar", "Selecione as notas e escolha: Ciência, Confirmar, Desconhecer ou Não realizada."],
          ["5 · Entrada", "Dê entrada na compra a partir da nota capturada, sem digitar de novo."],
        ].map(([t, d]) => (
          <div key={t} className="flex gap-6 py-3 text-sm">
            <b className="w-28 shrink-0 text-xs uppercase tracking-wider text-[#005792]">{t}</b>
            <span className="text-slate-600">{d}</span>
          </div>
        ))}
      </div>

      <Tela
        src={imgPercurso}
        unoptimized
        alt="Percurso: lista de notas recebidas, filtro de canceladas, menu MANIFESTAR e entrada de produto"
        legenda="Percurso pelas telas: lista, notas canceladas, menu MANIFESTAR e entrada de produto (dados fictícios)"
      />

      <h2>Quanto tempo muda (estimativa)</h2>
      <p>A conta depende do volume de notas e do seu processo de hoje. Use a fórmula com os seus números:</p>

      <div className="not-prose my-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm">
        <p className="font-bold text-slate-800 mb-1">Tempo gasto só para localizar as notas e ver a situação de cada uma</p>
        <p className="text-slate-600 mb-6">notas de entrada por mês × minutos por nota ÷ 60 = horas por mês</p>
        <p className="font-bold text-slate-800 mb-2">Exemplo ilustrativo (números inventados)</p>
        <dl className="divide-y divide-slate-200 text-slate-600">
          <div className="flex justify-between gap-4 py-2"><dt>Notas de entrada por mês (produto e serviço)</dt><dd className="font-bold">60</dd></div>
          <div className="flex justify-between gap-4 py-2"><dt>Minutos por nota para achar o arquivo ou o portal e ver a situação, hoje</dt><dd className="font-bold">6</dd></div>
          <div className="flex justify-between gap-4 py-2"><dt>Minutos por nota para ver a situação numa lista única</dt><dd className="font-bold">1</dd></div>
          <div className="flex justify-between gap-4 py-2"><dt>Horas por mês: hoje × lista única</dt><dd className="font-bold">6 × 1</dd></div>
        </dl>
        <p className="mt-4 text-slate-600">
          <strong>É uma estimativa, não uma medição de cliente.</strong> Os números do exemplo são premissas ilustrativas e não incluem a manifestação nem a entrada da compra. O tempo efetivo varia com o volume de notas, com quantos fornecedores mandam o arquivo e com o seu processo atual.
        </p>
      </div>

      <h2>O que continua com você</h2>
      <ul>
        <li>Conferir se a compra aconteceu e escolher a manifestação certa para cada nota.</li>
        <li>Decidir pagar, segurar ou renegociar uma conta ligada a uma nota cancelada.</li>
        <li>Apuração, enquadramento e crédito de CBS e IBS: seguem com a sua contabilidade.</li>
        <li>Manter o certificado digital A1 da empresa válido e o CNPJ configurado no <E9 />.</li>
        <li>Para NFS-e, acompanhar o que o município já disponibiliza no ambiente nacional.</li>
      </ul>

      <h2>Perguntas comuns</h2>
      <div className="not-prose my-6">
        <Faq aberto pergunta="Preciso esperar o fornecedor enviar o XML?">
          Não. A nota emitida contra o seu CNPJ é capturada pelo sistema. Para NFS-e, vale o que o ambiente nacional disponibiliza.
        </Faq>
        <Faq pergunta="NF-e e NFS-e aparecem no mesmo lugar?">
          As duas são capturadas pelo <E9 />, cada uma no seu padrão. Na NF-e há manifestação; na NFS-e, o sistema acompanha a situação da nota (regular ou cancelada), sem ação ativa. A NFS-e depende do município.
        </Faq>
        <Faq pergunta="O sistema mostra a NFS-e cancelada?">
          O <E9 /> acompanha a situação das NFS-e capturadas, regular ou cancelada. O que está disponível para cada nota depende do município e do que o ambiente nacional já oferece.
        </Faq>
        <Faq pergunta="A Ciência é automática?">
          Pode ser. No <E9 />, ela pode ser registrada automaticamente pelo sistema ou pelo botão MANIFESTAR → Ciência. Ela libera o XML completo, mas não é uma resposta conclusiva. Em regra, quem registra a Ciência fica obrigado a registrar depois uma manifestação conclusiva dentro do prazo, e a Ciência sozinha não impede o efeito do silêncio. Por isso, ativar o registro automático da Ciência é uma decisão que a sua contabilidade deve conhecer.
        </Faq>
        <Faq pergunta="Se a nota for cancelada depois de eu lançar a entrada, eu fico sabendo?">
          Na NF-e, a lista de recebidas mostra a nota como cancelada. O que fazer com a entrada já lançada continua sendo decisão sua e da contabilidade.
        </Faq>
        <Faq pergunta="Ciência é o mesmo que confirmar a compra?">
          Não. A Ciência é uma declaração à SEFAZ de que você tomou conhecimento da nota e não confirma a operação. A Confirmação diz que a operação aconteceu como está na nota.
        </Faq>
        <Faq pergunta="Qual a diferença entre Desconhecer e Operação não realizada?">
          Pergunte-se: fui eu que solicitei essa operação? Se não, é Desconhecimento. Se sim, mas ela não se concretizou (por exemplo, mercadoria recusada ou não entregue), é Operação não realizada, que no sistema exige justificativa.
        </Faq>
        <Faq pergunta="Quando a manifestação é obrigatória e qual o prazo?">
          Depende da operação, do segmento e da legislação vigente, e os prazos mudaram recentemente. Consulte a sua contabilidade; o <E9 /> registra e envia o evento, mas não define quando você deve manifestar.
        </Faq>
        <Faq pergunta="A manifestação vai para a SEFAZ na hora?">
          O sistema registra a sua resposta e a envia por uma rotina própria. Enquanto isso, a nota aparece como aguardando envio; depois, mostra o protocolo e o retorno da SEFAZ.
        </Faq>
        <Faq pergunta={<>O <E9 /> calcula o crédito de CBS e IBS?</>}>
          Não. O artigo trata do controle da nota recebida. O cálculo e a apuração seguem com a sua contabilidade.
        </Faq>
      </div>

      <h2 className="!text-xl">Continue lendo</h2>
      <p>
        →{" "}
        <Link href="/blog/01-dre-desatualizada">Por que a DRE da sua empresa está sempre desatualizada</Link>
        {" · "}→{" "}
        <Link href="/blog/02-conciliacao-bancaria-e9-gestao">Conciliação bancária no E9 Gestão</Link>
        {" · "}→{" "}
        <Link href="/blog/03-cobranca-recorrente-e9-gestao">Cobrança recorrente no E9 Gestão</Link>
      </p>
    </BlogPostLayout>
  );
}
