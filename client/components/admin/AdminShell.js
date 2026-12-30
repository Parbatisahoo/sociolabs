'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { IS_STAGING } from '@/lib/site';

const BASE = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000')
  .replace(/\/$/, '')
  .replace(/\/api$/, '');

const AdminContext = createContext(null);
export const useAdmin = () => useContext(AdminContext);

const MENU = [
  ['Dashboard', '/admin/'],
  ['Services', '/admin/services/'],
  ['Blog posts', '/admin/blogs/'],
  ['Case studies', '/admin/case-studies/'],
  ['Leads', '/admin/leads/'],
];

const norm = (p = '') => p.replace(/\/+$/, '') || '/';
const field = 'w-full rounded-lg border p-3 text-sm';

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const [token, setToken] = useState(null); // null = still checking
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    setToken(sessionStorage.getItem('adminToken') || '');
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem('adminToken');
    setToken('');
  }, []);

  const api = useCallback(
    async (path, method = 'GET', body) => {
      const res = await fetch(`${BASE}/api/admin${path}`, {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: body ? JSON.stringify(body) : undefined,
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) logout();
      if (!res.ok) {
        const detail = data.errors?.map((e) => `${e.path.join('.')}: ${e.message}`).join(', ');
        throw new Error(detail || data.message || `Request failed (${res.status})`);
      }
      return data;
    },
    [token, logout]
  );

  async function login(e) {
    e.preventDefault();
    setLoginError('');
    const values = Object.fromEntries(new FormData(e.target));
    try {
      const res = await fetch(`${BASE}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || `Login failed (${res.status})`);
      sessionStorage.setItem('adminToken', data.token);
      setToken(data.token);
    } catch (err) {
      setLoginError(
        err.message === 'Failed to fetch' ? 'Cannot reach the server. Is the backend running?' : err.message
      );
    }
  }

  if (token === null) return null;

  if (!token) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-50 px-4">
        <form onSubmit={login} className="w-full max-w-sm space-y-4 rounded-3xl border bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-extrabold">SocioLabs Admin</h1>
          <p className="text-sm text-gray-500">Log in to manage your website.</p>
          <input name="email" type="email" placeholder="Email" required className={field} />
          <input name="password" type="password" placeholder="Password" required className={field} />
          <button className="w-full rounded-full bg-brand-600 py-3 font-medium text-white hover:bg-brand-700">
            Log in
          </button>
          {loginError && <p className="text-sm text-red-600">{loginError}</p>}
        </form>
      </div>
    );
  }

  return (
    <AdminContext.Provider value={{ api }}>
      <div className="flex min-h-screen flex-col bg-brand-50 md:flex-row">
        <aside className="bg-ink text-white md:w-60 md:shrink-0">
          <div className="px-5 py-5 text-lg font-extrabold">SocioLabs Admin</div>
          <nav className="flex flex-wrap gap-1 px-3 pb-4 md:flex-col">
            {MENU.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className={`rounded-lg px-3 py-2 text-sm ${
                  norm(pathname) === norm(href) ? 'bg-brand-600 text-white' : 'text-white/75 hover:bg-white/10'
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </aside>

        <div className="flex-1">
          <div className="flex items-center justify-end gap-5 border-b bg-white px-6 py-3 text-sm">
            {IS_STAGING && (
  <span className="mr-auto rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
    Staging mode: hidden from search engines
  </span>
)}
            <a href="/" target="_blank" rel="noopener noreferrer" className="underline">View site</a>
            <button onClick={logout} className="underline">Log out</button>
          </div>
          <main className="mx-auto max-w-6xl p-6">{children}</main>
        </div>
      </div>
    </AdminContext.Provider>
  );
}