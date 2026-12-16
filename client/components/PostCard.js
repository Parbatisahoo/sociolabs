import Link from 'next/link';

export default function PostCard({ post }) {
  return (
    <article className="group overflow-hidden rounded-3xl border bg-white transition hover:-translate-y-1 hover:shadow-xl">
      {post.image && (
        <div className="overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <div className="p-6">
        {post.category && (
          <span className="mb-3 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            {post.category}
          </span>
        )}
        <h3 className="text-lg font-bold leading-snug">
          <Link href={`/${post.slug}/`} className="hover:text-brand-700">{post.title}</Link>
        </h3>
        {post.excerpt && <p className="mt-2 text-sm text-gray-600">{post.excerpt}</p>}
        <Link href={`/${post.slug}/`} className="mt-4 inline-block text-sm font-semibold text-brand-700">
          Read More →
        </Link>
      </div>
    </article>
  );
}