import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import Efeitos from "@/components/efeitos/Efeitos";
import ToastProvider from "@/components/ToastProvider";
import ThemeProvider from "@/providers/ThemeProvider";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const siteUrl = "https://davijanusz.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Davi Garcia Machado Janusz | Sistemas Web, Dashboards e Automações",
    template: "%s | Davi Janusz",
  },
  description:
    "Desenvolvimento de aplicações web sob medida, sistemas de gestão, dashboards e automação de processos para empresas e profissionais que precisam estruturar suas rotinas.",
  keywords: [
    "desenvolvedor web",
    "sistemas sob medida",
    "dashboard de gestão",
    "automação de processos",
    "Next.js",
    "React",
    "Supabase",
    "Davi Janusz",
  ],
  authors: [{ name: "Davi Garcia Machado Janusz" }],
  creator: "Davi Garcia Machado Janusz",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Davi Garcia Machado Janusz",
    title: "Davi Garcia Machado Janusz | Sistemas Web, Dashboards e Automações",
    description:
      "Sistemas web, painéis de gestão e automação de processos — da modelagem à publicação.",
    images: [
      {
        url: "/images/foto-davi.jpeg",
        width: 1032,
        height: 1548,
        alt: "Davi Garcia Machado Janusz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Davi Garcia Machado Janusz | Sistemas Web e Automações",
    description:
      "Aplicações web sob medida, dashboards de gestão e automações para pequenos negócios.",
    images: ["/images/foto-davi.jpeg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#090D16" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${archivo.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Efeitos />
          <ToastProvider />
        </ThemeProvider>
      </body>
    </html>
  );
}
