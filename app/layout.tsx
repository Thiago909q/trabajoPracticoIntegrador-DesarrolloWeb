import type { Metadata } from 'next';
import './globals.css';
import { Inter } from 'next/font/google';
import { QuizProvider } from '@/components/QuizContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Quiz Interactivo - Desarrollo Web',
  description: 'Proyecto final de Desarrollo Web con Next.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-black text-slate-100 antialiased`}>
        <QuizProvider>
          <div className="min-h-screen flex items-center justify-center px-4">
            <div className="w-full max-w-4xl min-h-[520px] bg-zinc-900/90 border border-zinc-800 rounded-3xl shadow-2xl p-8 md:p-10 flex flex-col">
              {children}
            </div>
          </div>
        </QuizProvider>
      </body>
    </html>
  );
}