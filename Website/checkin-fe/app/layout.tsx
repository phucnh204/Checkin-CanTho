import type { Metadata } from "next";
import { Be_Vietnam_Pro, Montserrat } from "next/font/google";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  variable: "--font-be-vietnam-pro",
  weight: ["400", "500", "600", "700"],
});

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  variable: "--font-montserrat",
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Du lịch Cần Thơ | Chợ nổi Cái Răng, Cồn Sơn, Cù Lao Mây",

  description:
    "Khám phá du lịch Cần Thơ với Chợ nổi Cái Răng, Cồn Sơn, Cù Lao Mây, lịch trình, kinh nghiệm, đặc sản và địa điểm check-in miền Tây.",

  icons: {
    icon: "/Checkin.png",
    shortcut: "/Checkin.png",
    apple: "/Checkin.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${beVietnam.variable} ${montserrat.variable}`}>
        {children}
      </body>
    </html>
  );
}