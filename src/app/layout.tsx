// src/app/layout.tsx
import './globals.css';
import Link from 'next/link';

// Remova as importações de fontes que você tinha aqui,
// pois o novo código não as usa.

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-pastel-amarelo min-h-screen flex flex-col">
        <header className="bg-pastel-lilas shadow-sm py-4 px-6">
          <nav className="container mx-auto flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold pastel-azul-escuro">
              Meu Blog
            </Link>
            <div className="space-x-4">
              <Link href="/" className="text-pastel-azul-escuro hover:text-pastel-azul-escuro transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-pastel-azul-escuro hover:pastel-azul-escuro transition-colors">
                Sobre
              </Link>
            </div>
          </nav>
        </header>
        <main className="flex-grow container mx-auto p-6">
          {children}
        </main>
      </body>
    </html>
  );
}