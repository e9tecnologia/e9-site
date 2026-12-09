// Registra o contato do site no Zoho CRM: empresa, contato e negócio em "Novo".
// Sem as três variáveis ZOHO_*, não faz nada: o formulário segue só por e-mail.
import type { Origem } from "@/lib/origem";

const CONTAS = "https://accounts.zoho.com/oauth/v2/token";
const API = "https://www.zohoapis.com/crm/v8";
const ESPERA = 8_000;

export type ContatoSite = {
  nome: string;
  email: string;
  empresa: string;
  telefone: string;
  titulo: string;
  descricao: string;
  origem: Origem;
};

let acesso: { token: string; validade: number } | null = null;

// O Zoho limita a geração de tokens: reaproveita enquanto valer.
async function token(id: string, segredo: string, renovacao: string): Promise<string> {
  if (acesso && Date.now() < acesso.validade) return acesso.token;
  const res = await fetch(CONTAS, {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "refresh_token",
      client_id: id,
      client_secret: segredo,
      refresh_token: renovacao,
    }),
    signal: AbortSignal.timeout(ESPERA),
  });
  const dados = await res.json();
  if (!dados.access_token) throw new Error(`token recusado (${dados.error ?? res.status})`);
  acesso = { token: dados.access_token, validade: Date.now() + 50 * 60_000 };
  return acesso.token;
}

// Cria um registro e devolve o id. Se já existir (mesma empresa ou e-mail),
// devolve o id existente sem alterar nada: o formulário é público.
async function criar(chave: string, modulo: string, registro: object): Promise<string> {
  const res = await fetch(`${API}/${modulo}`, {
    method: "POST",
    headers: { Authorization: `Zoho-oauthtoken ${chave}`, "Content-Type": "application/json" },
    body: JSON.stringify({ data: [registro] }),
    signal: AbortSignal.timeout(ESPERA),
  });
  const dados = await res.json();
  const item = dados.data?.[0] ?? dados;
  const id =
    item.code === "SUCCESS" ? item.details?.id
    : item.code === "DUPLICATE_DATA" ? (item.details?.duplicate_record?.id ?? item.details?.id)
    : undefined;
  // Só o código e o campo vão para o log, nunca os dados da pessoa.
  if (!id) throw new Error(`${modulo}: ${item.code ?? res.status} ${item.details?.api_name ?? ""}`.trim());
  return id;
}

export function origemDoLead({ fonte, referencia }: Origem): string {
  const pista = `${fonte ?? ""} ${referencia ?? ""}`.toLowerCase();
  if (/instagram/.test(pista)) return "Instagram";
  if (/linkedin|lnkd\.in/.test(pista)) return "LinkedIn";
  if (/whatsapp|wa\.me/.test(pista)) return "WhatsApp";
  return pista.trim() ? "Site" : "Direto";
}

export async function registrarNoZoho(c: ContatoSite): Promise<void> {
  const { ZOHO_CLIENT_ID: id, ZOHO_CLIENT_SECRET: segredo, ZOHO_REFRESH_TOKEN: renovacao } = process.env;
  if (!id || !segredo || !renovacao) return;

  const chave = await token(id, segredo, renovacao);
  const origem = origemDoLead(c.origem);
  const empresa = (c.empresa || c.nome).slice(0, 100);
  const [primeiro, ...resto] = c.nome.split(" ");

  const conta = await criar(chave, "Accounts", { Account_Name: empresa });
  const contato = await criar(chave, "Contacts", {
    First_Name: resto.length ? primeiro.slice(0, 40) : undefined,
    Last_Name: (resto.join(" ") || primeiro).slice(0, 80),
    Email: c.email,
    Phone: c.telefone || undefined,
    Account_Name: { id: conta },
    Lead_Source: origem,
  });
  const previsao = new Date(Date.now() + 30 * 86_400_000);
  await criar(chave, "Deals", {
    Deal_Name: `${c.titulo}: ${empresa}`.slice(0, 120),
    Stage: "Novo",
    // Campo obrigatório no Zoho; ajustar à mão durante o atendimento.
    Closing_Date: previsao.toISOString().slice(0, 10),
    Account_Name: { id: conta },
    Contact_Name: { id: contato },
    Lead_Source: origem,
    Description: c.descricao.slice(0, 32_000),
  });
}
