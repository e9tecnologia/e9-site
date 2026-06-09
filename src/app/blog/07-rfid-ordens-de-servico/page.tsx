import type { Metadata } from "next";
import BlogPostLayout from "@/components/BlogPostLayout";

export const metadata: Metadata = {
  title: "RFID no chão de fábrica: como rastrear ordens de serviço sem planilha — E9 Blog",
  description: "Como a identificação por RFID/NFC integrada ao ERP elimina o papel e as planilhas no acompanhamento de ordens de serviço na produção.",
  alternates: { canonical: "https://e9.com.br/blog/07-rfid-ordens-de-servico" },
  openGraph: {
    images: [{ url: "https://e9.com.br/og-image.png", width: 1200, height: 630 }],
  },
};

export default function Post() {
  return (
    <BlogPostLayout
      titulo="RFID no chão de fábrica: como rastrear ordens de serviço sem planilha e sem retrabalho"
      tag="Produção & RFID"
      data="2026-06-20"
      leitura="6 min"
      slug="07-rfid-ordens-de-servico"
      autor="Raphael Calazans"
      resumo="Saber onde está cada ordem de serviço no processo produtivo, quem executou cada etapa e quando — sem planilha, sem papel, integrado ao ERP em tempo real."
      cover="/images/blog/rfid-fabrica-cover.jpg"
      coverAlt="Operador com coletor RFID no chão de fábrica"
    >
      <p>Conteúdo em breve.</p>
    </BlogPostLayout>
  );
}
