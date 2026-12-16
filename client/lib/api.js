const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

async function get(path) {
  try {
    const res = await fetch(`${API}${path}`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export const getPosts = async (type, limit = 50) =>
  (await get(`/api/posts?type=${type}&limit=${limit}`))?.posts ?? [];

export const getPost = async (slug) => (await get(`/api/posts/${slug}`))?.post ?? null;

export const getSitemapItems = async () => (await get('/api/posts/_sitemap'))?.items ?? [];