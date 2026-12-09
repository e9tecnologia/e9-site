import { NextRequest, NextResponse, after } from "next/server";
import { Resend } from "resend";
import type { Origem } from "@/lib/origem";
import { registrarNoZoho } from "@/lib/zoho";

const resend = new Resend(process.env.RESEND_API_KEY);

// Definir EMAIL_FROM (ex.: "E9 Site <site@e9.com.br>") depois de verificar o domínio no Resend.
const REMETENTE = process.env.EMAIL_FROM || "E9 Site <onboarding@resend.dev>";

// Rate limiting simples em memória — reset a cada 60s por IP
const rateMap = new Map<string, { count: number; ts: number }>();
const RATE_LIMIT = 3;       // máx 3 envios
const RATE_WINDOW = 60_000; // por minuto

function checkRate(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now - entry.ts > RATE_WINDOW) {
    rateMap.set(ip, { count: 1, ts: now });
    return true;
  }
  if (entry.count >= RATE_LIMIT) return false;
  entry.count++;
  return true;
}

const tipoLabels: Record<string, string> = {
  proposta:  "Nova proposta",
  contato:   "Novo contato",
  parceiro:  "Novo parceiro",
};

// Tudo que vem do navegador é limitado em tamanho e, no HTML, tratado como texto.
const texto = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const linha = (v: unknown, max = 200) => texto(v, max).replace(/\s+/g, " ");
const escapar = (v: string) =>
  v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function linhasOrigem(origem: Origem, pagina: string): [string, string][] {
  const fonte = linha(origem.fonte, 80);
  const meio = linha(origem.meio, 80);
  const referencia = linha(origem.referencia, 120);
  return [
    ["Origem", [fonte, meio].filter(Boolean).join(" / ") || referencia || "direto"],
    ["Campanha", linha(origem.campanha, 80)],
    ["Entrou em", linha(origem.entrada, 200)],
    ["Veio de", referencia],
    ["Enviou em", pagina],
  ];
}

const formatar = (campos: [string, string][]) =>
  campos
    .filter(([, valor]) => valor)
    .map(([rotulo, valor]) => `${`${rotulo}:`.padEnd(11)}${valor}`)
    .join("\n");

export async function POST(req: NextRequest) {
  try {
    // Honeypot — bots preenchem campos ocultos
    const body = await req.json();
    if (body._hp) {
      return NextResponse.json({ ok: true }); // descarta silenciosamente
    }

    const nome = linha(body.nome);
    const email = linha(body.email);
    const empresa = linha(body.empresa);
    const mensagem = texto(body.mensagem, 5000);
    const tipo = linha(body.tipo, 20);

    if (!nome || !email || !mensagem) {
      return NextResponse.json({ error: "Campos obrigatórios faltando." }, { status: 400 });
    }

    // Rate limiting por IP
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
    if (!checkRate(ip)) {
      return NextResponse.json({ error: "Muitas tentativas. Aguarde um momento." }, { status: 429 });
    }

    const titulo = tipoLabels[tipo] ?? "Formulário";
    const assunto = `[E9 Site] ${titulo} — ${nome}${empresa ? ` (${empresa})` : ""}`;

    const campos = formatar([
      ["Nome", nome],
      ["E-mail", email],
      ["Empresa", empresa],
      ["Telefone", linha(body.telefone, 40)],
      ["Segmento", linha(body.segmento)],
      ["Perfil", linha(body.perfil)],
    ]);
    const origem = formatar(linhasOrigem(body.origem ?? {}, linha(body.pagina)));

    const bloco = "background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:20px;margin:0 0 20px;white-space:pre-wrap;font-size:13px;line-height:1.8";
    const html = `
      <div style="font-family:monospace;max-width:600px;margin:0 auto;color:#1e293b;font-size:14px;line-height:1.7">
        <div style="border-left:4px solid #005792;padding:4px 0 4px 16px;margin-bottom:24px">
          <p style="margin:0;font-size:16px;font-weight:bold;font-family:sans-serif">${titulo}</p>
          <p style="margin:0;color:#64748b;font-size:12px;font-family:sans-serif">e9.com.br — ${new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}</p>
        </div>

        <pre style="${bloco}">${escapar(campos)}</pre>
        <pre style="${bloco}">${escapar(origem)}</pre>

        <p style="margin:0 0 8px;font-weight:bold;font-family:sans-serif">Mensagem</p>
        <pre style="${bloco}">${escapar(mensagem)}</pre>

        <p style="margin:16px 0 0;font-size:11px;color:#94a3b8;font-family:sans-serif">Responda este email para contatar diretamente o remetente.</p>
      </div>
    `;

    // O Resend não lança exceção quando recusa o envio: devolve { error }.
    const { error } = await resend.emails.send({
      from: REMETENTE,
      to:   "contato@e9.com.br",
      replyTo: email,
      subject: assunto,
      html,
    });
    if (error) {
      console.error("Falha no envio do formulário:", error.name, error.message);
      return NextResponse.json({ error: "Falha no envio." }, { status: 502 });
    }

    // CRM depois da resposta: se o Zoho falhar, o e-mail já chegou.
    after(() =>
      registrarNoZoho({
        nome,
        email,
        empresa,
        telefone: linha(body.telefone, 40),
        titulo,
        descricao: [mensagem, campos, origem].join("\n\n"),
        origem: body.origem ?? {},
      }).catch((err) => console.error("Falha no Zoho:", err.message))
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Erro no formulário:", err);
    return NextResponse.json({ error: "Erro interno." }, { status: 500 });
  }
}
