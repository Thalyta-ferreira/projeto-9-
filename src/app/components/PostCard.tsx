import Link from 'next/link';

interface PostCardProps {
  title: string;
  excerpt: string;
  date: string;
  slug: string;
}

export default function PostCard({ title, excerpt, date, slug }: PostCardProps) {
  return (
    <div className="bg-pastel-lilas p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
      <Link href={`/posts/${slug}`}>
        <h2 className="text-2xl font-bold text-pastel-azul-escuro hover:text-pink-600 transition-colors">
          {title}
        </h2>
      </Link>
      <p className="text-sm text-pastel-azul-escuro mt-2">{date}</p>
      <p className="mt-4 text-pastel-azul-escuro">{excerpt}</p>
    </div>
  );
}