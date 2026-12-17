import { MetadataRoute } from "next";

const blogPosts: { slug: string; date: string }[] = [
  { slug: "09-captura-automatica-nfe-nfse",    date: "2026-12-17" },
  { slug: "08-pagamentos-api-banco-do-brasil",  date: "2026-12-07" },
  { slug: "07-rfid-ordens-de-servico",         date: "2026-06-20" },
  { slug: "06-documentos-fiscais-nfe-nfse",    date: "2026-06-10" },
  { slug: "05-unidades-de-negocio-erp",        date: "2026-06-02" },
  { slug: "03-cobranca-recorrente-e9-gestao",  date: "2026-05-21" },
  { slug: "02-conciliacao-bancaria-e9-gestao", date: "2026-05-15" },
  { slug: "01-dre-desatualizada",              date: "2026-05-13" },
  { slug: "03-multi-cnpj-como-gerenciar",      date: "2026-04-20" },
  { slug: "04-integracao-bancaria-erp",        date: "2026-04-10" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://e9.com.br";
  const now = new Date();

  const posts: MetadataRoute.Sitemap = blogPosts.map(({ slug, date }) => ({
    url: `${base}/blog/${slug}`,
    lastModified: new Date(date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    { url: base,                lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${base}/gestao`,    lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/cases`,     lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/parceiros`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/blog`,      lastModified: now, changeFrequency: "weekly",  priority: 0.7 },
    { url: `${base}/contato`,   lastModified: now, changeFrequency: "yearly",  priority: 0.6 },
    ...posts,
  ];
}
