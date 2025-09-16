// src/app/about/page.tsx
export default function AboutPage() {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <h1 className="text-4xl font-bold text-pastel-azul-escuro mb-4">Sobre Mim</h1>
      <p className="text-lg text-pastel-azul-escuro mb-4">
        Olá! Sou um desenvolvedor apaixonado por tecnologia e software. Este blog é um projeto para
        praticar Next.js App Router, Server e Client Components.
      </p>
      <p className="text-pastel-azul-escuro">
        Você pode me encontrar nas redes sociais ou entrar em contato:
      </p>
      <ul className="mt-4 list-disc list-inside space-y-2 text-blue-600">
        <li><a href="#" className="hover:underline">Twitter</a></li>
        <li><a href="#" className="hover:underline">GitHub</a></li>
      </ul>
    </div>
  );
}