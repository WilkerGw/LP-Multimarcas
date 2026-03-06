import type { Metadata } from "next";
import { Oswald, Inter, DM_Sans, Bebas_Neue } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-card",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  variable: "--font-impact",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Semi-Novos Multimarca | Veículos Seminovos com Garantia",
  description:
    "Encontre seu próximo veículo seminovo com qualidade, procedência e garantia. Mais de 500 veículos disponíveis. Financiamento facilitado e troca com troco.",
  keywords: [
    "seminovos",
    "carros usados",
    "veículos seminovos",
    "comprar carro",
    "financiamento veicular",
    "troca de carro",
  ],
  openGraph: {
    title: "Semi-Novos Multimarca",
    description: "Qualidade e confiança em cada quilômetro",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${oswald.variable} ${inter.variable} ${dmSans.variable} ${bebasNeue.variable} max-w-full overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
