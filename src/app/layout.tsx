import type { Metadata } from "next";
import "./globals.css";
import { Cairo, Tajawal, Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
});

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['200', '300', '400', '500', '700', '800', '900'],
  variable: '--font-tajawal',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "SmartCake AI ERP - نظام ذكي لإدارة المخبوزات",
  description: "نظام ERP ذكي ومتقدم لإدارة مصنع كيك، يشمل الإنتاج، الطلبات، التوزيع، المخزون، المحاسبة، التسعير، الجودة، التوصيل",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${inter.variable} ${cairo.variable} ${tajawal.variable} antialiased`}
      >
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
          {children}
        </div>
      </body>
    </html>
  );
}
