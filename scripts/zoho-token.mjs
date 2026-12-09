// Troca o código do Self Client pelo token permanente (ZOHO_REFRESH_TOKEN).
// Rode no seu terminal:  node scripts/zoho-token.mjs
// Nada é gravado em arquivo. Não cole o resultado em chat nem no repositório.
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const client_id = (await rl.question("Client ID: ")).trim();
const client_secret = (await rl.question("Client Secret: ")).trim();
const code = (await rl.question("Código gerado (Generate Code): ")).trim();
rl.close();

const res = await fetch("https://accounts.zoho.com/oauth/v2/token", {
  method: "POST",
  body: new URLSearchParams({ grant_type: "authorization_code", client_id, client_secret, code }),
});
const dados = await res.json();

if (!dados.refresh_token) {
  console.error(`\nNão deu certo: ${dados.error ?? res.status}. O código vence em poucos minutos: gere outro.`);
  process.exit(1);
}
console.log(`\nZOHO_REFRESH_TOKEN (cadastre na Vercel e limpe a tela):\n${dados.refresh_token}`);
