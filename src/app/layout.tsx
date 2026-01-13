import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Moon Reformer Pilates | Premium Pilates Studio Sarajevo",
  description: "Unaprijedite svoj trening u Moon Reformer Pilates studiju u srcu Sarajeva. Stručni instruktori, personalizovana briga i miran ambijent u Starom Gradu. | Elevate your practice with premium Reformer Pilates in Sarajevo.",
  keywords: ["pilates", "reformer pilates", "sarajevo", "fitness", "wellness", "pilates studio", "trening", "vježbanje"],
  openGraph: {
    title: "Moon Reformer Pilates | Premium Pilates Studio Sarajevo",
    description: "Mjesto gdje se snaga, pokret i mir susreću. Premium Reformer Pilates u srcu Sarajeva.",
    type: "website",
    locale: "bs_BA",
    alternateLocale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bs">
      <body>{children}</body>
    </html>
  );
}
