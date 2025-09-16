// src/app/posts/[slug]/page.tsx
import LikeButton from '../../components/LikeButton';
import { notFound } from 'next/navigation';

// Dados de posts simulados
const posts = [
  {
    slug: 'meu-primeiro-post',
    title: 'Meu Primeiro Post em Next.js',
    date: '15 de Setembro, 2025',
    author: 'Equipe do Blog',
    content: 'Este é o conteúdo completo do meu primeiro post. Ele demonstra o uso de Server Components para buscar dados e renderizar conteúdo estático, além de um Client Component interativo.',
  },
  {
    slug: 'roteamento-dinamico-no-nextjs',
    title: 'Entendendo o Roteamento Dinâmico',
    date: '16 de Setembro, 2025',
    author: 'Equipe do Blog',
    content: 'Aqui exploramos como o roteamento dinâmico no Next.js App Router permite criar URLs flexíveis, como `/posts/nome-do-post`, que podem ser geradas a partir de dados.',
  },
];

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto bg-pastel-lilas p-8 rounded-lg shadow-md">
      <h1 className="text-4xl font-extrabold text-pastel-azul-escuro mb-2">{post.title}</h1>
      <p className="text-sm text-pastel-azul-escuro">
        Por {post.author} em {post.date}
      </p>
      <article className="mt-8 text-lg text-pastel-azul-escuro leading-relaxed">
        {post.content}
      </article>
      <div className="mt-8 pt-4 border-t border-pastel-azul-escuro">
        <LikeButton />
      </div>
    </div>
  );
}