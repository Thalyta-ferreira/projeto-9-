// src/app/page.tsx
import PostCard from './components/PostCard';

const getPosts = async () => {
  // Dados de posts simulados
  const posts = [
    {
      slug: 'meu-primeiro-post',
      title: 'Meu Primeiro Post em Next.js',
      excerpt: 'Este é o primeiro post do meu blog pessoal, feito com Next.js App Router.',
      date: '15 de Setembro, 2025',
    },
    {
      slug: 'roteamento-dinamico-no-nextjs',
      title: 'Entendendo o Roteamento Dinâmico',
      excerpt: 'Uma exploração de como o Next.js lida com rotas dinâmicas, como `/posts/[slug]`.',
      date: '16 de Setembro, 2025',
    },
  ];
  return posts;
};

export default async function HomePage() {
  const posts = await getPosts();

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-extrabold pastel-azul-escuro text-center text-pastel-azul-escuro">Últimos Posts</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <PostCard
            key={post.slug}
            title={post.title}
            excerpt={post.excerpt}
            date={post.date}
            slug={post.slug}
          />
        ))}
      </div>
    </div>
  );
}