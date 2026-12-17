import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlogPostLayout from "@/components/BlogPostLayout";
import Calculadora from "./Calculadora";
import imgEnvio from "./envio-api-banco-do-brasil.jpg";
import icoBB from "./logo_001_bb.png";
import icoBradesco from "./logo_237_bradesco.png";
import icoInter from "./logo_077_inter.png";
import icoItau from "./logo_341_itau.png";
import icoSicoob from "./logo_756_sicoob.png";

export const metadata: Metadata = {
  title: "Pagar e receber pela API do Banco do Brasil no ERP",
  description: "O banco vê só a linha do extrato; o ERP tem a nota, o cliente e o histórico. Pague e cobre pela API do Banco do Brasil, sem digitar duas vezes.",
  alternates: { canonical: "https://e9.com.br/blog/08-pagamentos-api-banco-do-brasil" },
  openGraph: {
    images: [{ url: "https://e9.com.br/og-image.png", width: 1200, height: 630 }],
  },
};

const bancos = [
  { nome: "Banco do Brasil", ico: icoBB },
  { nome: "Bradesco", ico: icoBradesco },
  { nome: "Inter", ico: icoInter },
  { nome: "Itaú", ico: icoItau },
  { nome: "Sicoob", ico: icoSicoob },
];

const perguntas = [
  { p: "O sistema consegue tirar dinheiro sozinho?", r: "Não. Sem a autorização no banco, nada é pago." },
  { p: "Quais pagamentos saem pela API?", r: "Boletos, TED e Pix, na mesma tela de envio. O Pix pode ser por chave, por agência e conta ou por QR Code: você cola o código Pix copia e cola, estático ou dinâmico, e o sistema mostra o recebedor, o valor e o identificador antes do envio." },
  { p: "Quem paga por arquivo precisa mudar?", r: "Não. A remessa e o retorno de pagamento continuam para Bradesco e Itaú. A API é o caminho com o Banco do Brasil." },
  { p: "O pagamento cai na hora?", r: "O sistema envia e consulta o banco direto, sem arquivo de retorno, e a situação aparece em instantes. A liquidação segue o prazo do meio de pagamento e do convênio." },
  { p: "E a cobrança pela API?", r: "Também sai pelo Banco do Brasil: o E9 Gestão emite boleto, boleto com QR Code Pix e Pix de cobrança em lote, sem arquivo de remessa. Quando o banco informa o pagamento, o sistema sugere a baixa e você confirma." },
  { p: "Meu banco não é o Banco do Brasil. E agora?", r: "Também trabalhamos com Bradesco, Inter, Itaú e Sicoob. API com outros bancos é sob medida: avaliamos e integramos, após análise." },
];

export default function Post() {
  return (
    <BlogPostLayout
      titulo="Pagar e receber pela API do Banco do Brasil: o banco movimenta, o ERP sabe o porquê"
      tag="Gestão Financeira"
      data="2026-12-07"
      leitura="7 min"
      slug="08-pagamentos-api-banco-do-brasil"
      autor="Thiago Pastore"
      resumo="No banco, um pagamento ou um recebimento é uma linha no extrato. No E9 Gestão, é uma conta com nota, cliente ou fornecedor, anexo e histórico. Com a API do Banco do Brasil, você paga e cobra direto do sistema, com todo esse contexto e sem digitar duas vezes."
    >

      <div className="not-prose my-2 rounded-2xl border border-[#ffcb05]/40 bg-amber-50 p-5 flex gap-4 items-start">
        <span className="text-2xl mt-0.5">💡</span>
        <div>
          <p className="text-sm font-bold text-amber-800 mb-1">Leia também</p>
          <p className="text-sm text-amber-700">
            Em{" "}
            <Link href="/blog/02-conciliacao-bancaria-e9-gestao" className="underline font-semibold hover:text-amber-900">
              Conciliação bancária no E9 Gestão
            </Link>{" "}
            mostramos como trazer o banco para dentro do sistema. Agora é o caminho de ida: mandar o pagamento do sistema para o banco.
          </p>
        </div>
      </div>

      <h2>No banco falta contexto. No ERP está tudo junto.</h2>
      <p>
        Quem paga fornecedor direto no internet banking conhece a cena: semanas depois, alguém pergunta de que é aquele valor,
        e a resposta não está lá. O banco registra o pagamento; a história dele fica no ERP.
      </p>

      <div className="not-prose my-8 grid gap-4 sm:grid-cols-[1fr_1.25fr]">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-3">No internet banking</p>
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 font-mono text-sm text-slate-600">
            09/12 PAGTO TITULO<br />R$ 1.480,00
          </div>
          <p className="mt-3 text-sm font-semibold text-red-700">De qual nota? Quem pediu? Cadê o documento?</p>
        </div>
        <div className="rounded-2xl border-2 border-[#005792] bg-blue-50 p-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#005792] mb-3">No E9 Gestão</p>
          <ul className="text-sm text-slate-700 divide-y divide-blue-100">
            <li className="py-1.5 font-bold">Papelaria Modelo Ltda · R$ 1.480,00</li>
            <li className="py-1.5">🧾 Nota fiscal 000.123 · parcela 1 de 3</li>
            <li className="py-1.5">💬 Observação: entrega conferida pelo almoxarifado</li>
            <li className="py-1.5">📎 nota.pdf · pedido.pdf</li>
            <li className="py-1.5">🏷️ Classificação: Material de escritório</li>
          </ul>
        </div>
      </div>

      <p>
        E no ERP dá para buscar e filtrar do seu jeito: por fornecedor, meio de pagamento, situação e, se a empresa usa, projeto.
        Por isso o pagamento deve nascer no sistema, e não no banco.
      </p>

      <h2>O trabalho que fica entre o sistema e o banco</h2>
      <p>Quando sistema e banco não conversam, alguém no financeiro vira a ponte:</p>
      <div className="not-prose my-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          ["🔐", "Entrar no banco, toda vez"],
          ["📂", "Gerar, subir e importar arquivos"],
          ["⌨️", "Digitar o mesmo pagamento duas vezes: no sistema e no banco"],
          ["📎", "Baixar o comprovante e anexar à mão"],
        ].map(([i, t]) => (
          <div key={t} className="rounded-xl border border-slate-200 bg-white p-4 text-center text-sm text-slate-600">
            <div className="text-2xl mb-1">{i}</div>{t}
          </div>
        ))}
      </div>
      <p>
        Cada passo manual é tempo e é chance de erro: um valor digitado diferente, um pagamento lançado no banco e esquecido no sistema.
      </p>

      <h2>Com a API, o sistema conversa direto com o banco</h2>
      <p>
        API é um canal direto entre dois sistemas. Com ela, o E9 Gestão envia o pagamento ao Banco do Brasil e consulta a situação
        direto, sem esperar um arquivo de retorno: ela aparece em instantes. A conexão usa as credenciais e o certificado digital da sua empresa.
      </p>
      <div className="not-prose my-8 flex flex-wrap gap-2">
        {[
          ["Lançar", "contas a pagar, já classificado", false],
          ["Enviar", "marca os títulos na tela", false],
          ["Autorizar", "no banco, por quem tem alçada", true],
          ["Baixar", "na confirmação do banco", false],
          ["Comprovar", "PDF a um clique, no título", false],
        ].map(([t, d, y]) => (
          <div key={t as string} className={`flex-1 min-w-[120px] rounded-xl border p-3 text-center ${y ? "border-[#ffcb05] bg-amber-50" : "border-slate-200 bg-white"}`}>
            <p className="text-sm font-black text-[#005792]">{t}</p>
            <p className="text-xs text-slate-500 mt-1">{d}</p>
          </div>
        ))}
      </div>

      <h2>Como funciona no E9 Gestão</h2>
      <p>
        <strong>1. O título nasce completo.</strong> Fornecedor, vencimento, valor, classificação e forma de pagamento ficam no lançamento.
        A lista mostra o que está aberto, agendado e vencido, e quais títulos seguem por API.
      </p>

      <p>
        <strong>2. O envio e a situação ficam na mesma tela.</strong> O financeiro escolhe a conta do Banco do Brasil, marca os títulos e envia.
        Boleto, TED e Pix saem juntos, inclusive Pix por QR Code (copia e cola). Cada linha mostra a situação devolvida pelo banco, a data do pagamento, o vencimento e o favorecido.
      </p>
      <p>
        <strong>Pix por QR Code.</strong> Recebeu uma cobrança Pix com QR Code? No contas a pagar, cole o código copia e cola.
        O E9 Gestão lê o nome do recebedor, o valor, o identificador e se o QR Code é estático ou dinâmico, e o título segue no mesmo envio pela API.
      </p>
      <figure className="not-prose my-8 overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
        <Image src={imgEnvio} alt="Tela de envio por API ao Banco do Brasil com situações pago, agendado e desautorizado" className="w-full h-auto" />
        <figcaption className="border-t border-slate-100 px-4 py-2 text-center text-xs text-slate-400">
          Envio por API: pago, agendado e desautorizado (enviado, aguardando autorização no banco), cada um com o seu meio de pagamento · dados fictícios
        </figcaption>
      </figure>

      <blockquote>
        <strong>3. Enviar não é pagar.</strong> O dinheiro só sai quando o responsável autoriza no Banco do Brasil. Quem monta o envio
        não precisa ter poder para liberar. Quando o banco confirma, o título passa a pago e a movimentação é lançada.
        A baixa automática exige o mesmo valor e a mesma conta do envio. Na tela, “desautorizado” quer dizer que o pagamento chegou ao banco e ainda espera essa autorização.
      </blockquote>

      <p>
        <strong>4. O comprovante sai do sistema.</strong> No título pago, o comprovante em PDF, com a autenticação do banco, fica a um clique.
        Ninguém precisa entrar no banco para buscá-lo.
      </p>
      <div className="not-prose my-6">
        <pre className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-5 font-mono text-xs leading-relaxed text-slate-600">{`BANCO DO BRASIL                    COMPROVANTE
PAGAMENTO DE TITULOS
PAGADOR:       EMPRESA MODELO
BENEFICIARIO:  PAPELARIA MODELO LTDA
VALOR DO DOCUMENTO                      1.480,00
------------------------------------------------
NR. AUTENTICACAO        X.XXX.XXX.XXX.XXX.XXX

Emitido pelo E9 Gestão com dados consultados
na API do Banco do Brasil`}</pre>
        <p className="mt-2 text-center text-xs text-slate-400">Trecho ilustrativo do comprovante de boleto gerado no E9 Gestão · dados fictícios</p>
      </div>

      <h2>O que muda no dia a dia</h2>
      <div className="not-prose my-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-100 text-left text-xs uppercase tracking-wide text-slate-500">
              <th className="p-3">Etapa</th><th className="p-3">Direto no internet banking</th><th className="p-3">Pela API, no E9 Gestão</th>
            </tr>
          </thead>
          <tbody className="text-slate-600">
            {[
              ["Cadastro do pagamento", "Digitado no banco, depois lançado no sistema", "Uma vez só, no contas a pagar"],
              ["Envio", "Um a um, no site do banco", "Marcar e enviar o lote na tela"],
              ["Autorização", "No banco", "No banco"],
              ["Situação", "Entrar no banco para conferir", "Volta para o título"],
              ["Baixa e comprovante", "À mão, um por um", "Na confirmação do banco; comprovante a um clique"],
              ["Contexto", "Uma linha no extrato", "Nota, anexo, observação e classificação"],
            ].map(([a, b, c]) => (
              <tr key={a} className="border-b border-slate-100">
                <td className="p-3 font-semibold text-slate-800">{a}</td><td className="p-3">{b}</td><td className="p-3 text-[#005792] font-medium">{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        E quem paga por arquivo? O E9 Gestão continua com remessa e retorno de pagamento para Bradesco e Itaú.
        A API é o caminho com o Banco do Brasil.
      </p>

      <h2>E para receber? O mesmo contexto, no caminho de volta</h2>
      <p>
        No extrato, um recebimento também é só uma linha: “PIX RECEBIDO R$ 2.350,00”. De qual cliente? De qual nota? Era a parcela 2 ou a 3?
        No E9 Gestão, a cobrança nasce do título do contas a receber, com cliente, nota, parcela e classificação. Quando o dinheiro entra,
        o sistema sabe a qual conta ele pertence.
      </p>

      <div className="not-prose my-8 grid gap-4 sm:grid-cols-[1fr_1.25fr]">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-3">No internet banking</p>
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 font-mono text-sm text-slate-600">
            12/12 PIX RECEBIDO<br />R$ 2.350,00
          </div>
          <p className="mt-3 text-sm font-semibold text-red-700">Quem pagou? Qual nota? Qual parcela?</p>
        </div>
        <div className="rounded-2xl border-2 border-[#005792] bg-blue-50 p-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#005792] mb-3">No E9 Gestão</p>
          <ul className="text-sm text-slate-700 divide-y divide-blue-100">
            <li className="py-1.5 font-bold">Cliente Exemplo Ltda · R$ 2.350,00</li>
            <li className="py-1.5">🧾 Nota fiscal 000.456 · parcela 2 de 4</li>
            <li className="py-1.5">🏦 Boleto com QR Code Pix · nosso número no banco</li>
            <li className="py-1.5">✅ Pago · sugestão de baixa de R$ 2.350,00</li>
          </ul>
        </div>
      </div>

      <h3>Boleto, boleto com QR Code Pix ou Pix: emitidos em lote, sem remessa</h3>
      <p>
        Na tela de cobranças, o financeiro marca os títulos e escolhe <strong>Emitir boletos</strong> ou <strong>Emitir Pix</strong>.
        Cada título vira uma cobrança registrada no Banco do Brasil pela API, sem gerar nem subir arquivo de remessa.
        O seu cliente recebe um boleto que pode ser pago pelo código de barras ou pelo QR Code Pix impresso nele.
      </p>
      <div className="not-prose my-8 grid gap-3 sm:grid-cols-3">
        {[
          ["📄", "Boleto", "PDF para enviar ao cliente e linha digitável para copiar, com o nosso número do banco."],
          ["🔳", "Boleto com QR Code Pix", "O cliente escolhe: código de barras ou Pix, no mesmo documento."],
          ["⚡", "Pix de cobrança", "QR Code e copia e cola gerados pelo banco, válidos por 24 horas."],
        ].map(([i, t, d]) => (
          <div key={t} className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-2xl mb-1">{i}</div>
            <p className="text-sm font-black text-[#005792]">{t}</p>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">{d}</p>
          </div>
        ))}
      </div>

      <h3>Você acompanha cada cobrança, sem entrar no banco</h3>
      <p>
        A emissão roda em segundo plano, um título de cada vez, com uma barra de andamento: quantos foram <strong>registrados</strong>,
        quantos ficaram <strong>incertos</strong> e quantos o banco <strong>recusou</strong>. Depois, a lista separa o que importa:
      </p>
      <ul>
        <li><strong>Em aberto no banco:</strong> cobranças registradas, aguardando pagamento.</li>
        <li><strong>Pagas, com sugestão de baixa:</strong> o banco informou o pagamento e o sistema já mostra o valor a baixar.</li>
        <li><strong>Com problema ou incertas:</strong> dá para conferir no banco direto da tela, sem abrir o internet banking.</li>
      </ul>

      <h3>A baixa fica com você</h3>
      <p>
        Quando o banco informa o pagamento, o E9 Gestão sugere a baixa com o valor recebido. O financeiro decide: baixa o título,
        ignora a sugestão ou confere a cobrança no banco. Se o cliente não vai mais pagar aquela cobrança, ela pode ser cancelada no banco
        pela própria tela, e o título volta para a carteira.
      </p>
      <div className="not-prose my-8 flex flex-wrap gap-2">
        {[
          ["Lançar", "título no contas a receber", false],
          ["Emitir", "boleto, boleto com Pix ou Pix", false],
          ["Enviar", "PDF, linha digitável ou QR Code", false],
          ["Receber", "o banco informa o pagamento", true],
          ["Baixar", "pela sugestão, com o valor pago", false],
        ].map(([t, d, y]) => (
          <div key={t as string} className={`flex-1 min-w-[120px] rounded-xl border p-3 text-center ${y ? "border-[#ffcb05] bg-amber-50" : "border-slate-200 bg-white"}`}>
            <p className="text-sm font-black text-[#005792]">{t}</p>
            <p className="text-xs text-slate-500 mt-1">{d}</p>
          </div>
        ))}
      </div>
      <p>
        Quem cobra por arquivo continua com remessa e retorno de cobrança no Banco do Brasil, Bradesco, Itaú e Sicoob.
        Nos próximos artigos da série, a cobrança ganha um texto só dela.
      </p>

      <h2>Quanto tempo isso representa na sua operação</h2>
      <Calculadora />

      <h2>Bancos com que trabalhamos</h2>
      <p>Você não precisa trocar de banco. O E9 Gestão trabalha com:</p>
      <div className="not-prose my-6 flex flex-wrap gap-3">
        {bancos.map((b) => (
          <span key={b.nome} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700">
            <Image src={b.ico} alt="" width={28} height={28} className="rounded-md" />{b.nome}
          </span>
        ))}
      </div>
      <p><strong>Seu banco tem API?</strong> Avaliamos e integramos sob medida.</p>

      <h2>O que sua empresa precisa</h2>
      <div className="not-prose my-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="mb-2 text-sm font-black text-[#005792]">No banco</p>
          <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
            <li>Conta empresarial no Banco do Brasil</li><li>Convênio de pagamentos</li><li>Credenciais da API e certificado digital</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="mb-2 text-sm font-black text-[#005792]">Bom saber</p>
          <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
            <li>Prazos e regras de autorização são os do convênio</li><li>Confirme as condições com o seu gerente</li>
          </ul>
        </div>
      </div>

      <h2>Perguntas frequentes</h2>
      {perguntas.map(({ p, r }) => (
        <div key={p}>
          <h3>{p}</h3>
          <p>{r}</p>
        </div>
      ))}

      <p>
        Antes do pagamento, a nota de compra precisa entrar no sistema: veja como funciona a{" "}
        <Link href="/blog/09-captura-automatica-nfe-nfse">captura de NF-e e NFS-e e a manifestação do destinatário</Link>.
      </p>
      <p>
        Veja também como o <Link href="/gestao">E9 Gestão</Link> integra financeiro, fiscal e contábil.
      </p>
    </BlogPostLayout>
  );
}
