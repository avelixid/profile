import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Head from "next/head";
import { JsonLd } from "@/components/JsonLd";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  // Metadata Dasar
  metadataBase: new URL('https://avelix.aeria.my.id'),
  title: {
    default: "Avelix - Digital Studio untuk Solusi Software Modern",
    template: "%s | Avelix",
  },
  description: "Avelix adalah digital studio yang menghadirkan solusi teknologi inovatif melalui layanan pengembangan software berkualitas, termasuk web, backend, frontend, dan UI/UX design.",
  alternates: {
    canonical: '/',
  },
  keywords: ['Avelix', 'Digital Studio', 'Web Development', 'Software House', 'UI/UX Design', 'Jasa Pembuatan Website', 'Backend Development', 'Frontend Development', 'Tasikmalaya', 'Indonesia'],
  // Open Graph (Untuk Media Sosial seperti Facebook dan WhatsApp)
  openGraph: {
    title: 'Avelix - Digital Studio untuk Software Modern',
    description: 'Avelix menghadirkan solusi teknologi inovatif melalui layanan pengembangan software berkualitas dan produk digital yang berdampak nyata untuk bisnis Anda.',
    url: 'https://avelix.aeria.my.id',
    siteName: 'Avelix',
    images: [
      {
        url: 'https://avelix.aeria.my.id/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Avelix Digital Studio',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },

  // Twitter Card (Untuk Twitter/X)
  twitter: {
    card: 'summary_large_image',
    site: '@avelix', // Ganti dengan username Twitter Anda jika ada
    creator: '@avelix',
    images: 'https://avelix.aeria.my.id/og-image.png',
  },

  // Ikon Aplikasi
  icons: {
    icon: "/icons/favicon.ico",
    shortcut: "/icons/favicon.ico",
    apple: "/icons/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`scroll-smooth`}>
      <Head>
        <JsonLd />
      </Head>
      <body className={`${poppins.variable} antialiased`}>
        <div className="min-h-screen bg-background">
          <Navbar />
          {children}
        </div>
      </body>
    </html>
  );
}