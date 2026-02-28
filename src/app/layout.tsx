import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";


const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ÜÇ-EL Asansör İzmir | Montaj, Bakım ve Revizyon",
  description:
    "1988'den beri İzmir'de profesyonel asansör montaj, bakım, revizyon ve 7/24 arıza servisi. EN81 ve CE standartlarında güvenli çözümler.",
  keywords:
    "asansör İzmir, asansör bakım, asansör montaj, revizyon, üç-el asansör, Çiğli asansör, Karşıyaka asansör",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
