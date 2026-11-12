import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'سامانه مدیریت کپسول‌های اطفاء حریق',
  description: 'سامانه هوشمند پایش، مدیریت و بازرسی کپسول‌های آتش‌نشانی با هشدار تاریخ شارژ مجدد، ثبت وضعیت سلامت و موقعیت مکانی',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    title: 'سامانه مدیریت کپسول‌های اطفاء حریق',
    description: 'سامانه هوشمند پایش، مدیریت و بازرسی کپسول‌های آتش‌نشانی با هشدار تاریخ شارژ مجدد، ثبت وضعیت سلامت و موقعیت مکانی',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'سامانه مدیریت کپسول‌های اطفاء حریق',
    description: 'سامانه هوشمند پایش، مدیریت و بازرسی کپسول‌های آتش‌نشانی با هشدار تاریخ شارژ مجدد، ثبت وضعیت سلامت و موقعیت مکانی',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-slate-950 text-slate-100 font-sans antialiased min-h-screen selection:bg-amber-500/30 selection:text-amber-200" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

