'use client';

import { useState, useEffect } from 'react';

// Simple admin page: sign in, see the latest published pieces, jump to the tools
// that matter. Indexing is done in Search Console, and traffic numbers live in
// Google Analytics and Search Console, so none of that is duplicated here.

type Article = { title?: string; date?: string; slug?: string; category?: string };

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [isAuthed, setIsAuthed] = useState(false);
  const [authError, setAuthError] = useState('');
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);

  // The password is the REINDEX_SECRET env var, verified server-side and never
  // shipped in the client bundle.
  const handleLogin = async () => {
    try {
      const res = await fetch('/api/reindex', { headers: { Authorization: `Bearer ${password}` } });
      if (res.ok) { setIsAuthed(true); setAuthError(''); }
      else { setAuthError('Wrong password'); setPassword(''); }
    } catch { setAuthError('Network error'); }
  };

  useEffect(() => {
    if (!isAuthed) return;
    setLoading(true);
    fetch('/api/recent-articles')
      .then((r) => (r.ok ? r.json() : { articles: [] }))
      .then((j) => setArticles(Array.isArray(j.articles) ? j.articles : []))
      .catch(() => setArticles([]))
      .finally(() => setLoading(false));
  }, [isAuthed]);

  if (!isAuthed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-slate-900/80 border border-blue-500/30 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-blue-400 mb-2">PolicyRix Admin</h1>
            <p className="text-slate-400">Sign in</p>
          </div>
          <input
            type="password" placeholder="Enter admin password" value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            className="w-full bg-slate-800/50 border border-blue-500/20 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/50 transition mb-4"
          />
          <button onClick={handleLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition">
            Sign in
          </button>
          {authError && <p className="text-red-400 mt-4 text-center text-sm">{authError}</p>}
        </div>
      </div>
    );
  }

  const links = [
    { label: 'Search Console (performance)', href: 'https://search.google.com/u/1/search-console/performance/search-analytics?resource_id=sc-domain%3Apolicyrix.com' },
    { label: 'Search Console (indexing)', href: 'https://search.google.com/u/1/search-console/index?resource_id=sc-domain%3Apolicyrix.com' },
    { label: 'Google Analytics', href: 'https://analytics.google.com' },
    { label: 'Vercel', href: 'https://vercel.com/dashboard' },
    { label: 'GitHub repo', href: 'https://github.com/skmohanty2628/PolicyGlobal' },
    { label: 'Guides', href: '/guides' },
    { label: 'Tools', href: '/tools' },
    { label: 'Sitemap', href: '/sitemap.xml' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="border-b border-slate-700/50 bg-slate-900/80">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-400">PolicyRix Admin</h1>
          <button onClick={() => setIsAuthed(false)}
            className="px-4 py-2 text-sm text-red-400 hover:text-red-300 border border-red-500/20 rounded-lg hover:bg-red-500/10 transition">
            Sign out
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
        <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-6">
          <h2 className="text-lg font-bold text-white mb-1">Published analysis articles</h2>
          <p className="text-sm text-slate-400 mb-4">
            {loading ? 'Loading...' : `${articles.length} articles. Newest first, latest 10 shown.`}
          </p>
          <ul className="divide-y divide-slate-800">
            {articles.slice(0, 10).map((a) => (
              <li key={`${a.date}-${a.slug}`} className="py-3 flex items-center justify-between gap-4">
                <a href={`/news/${a.date}/${a.slug}`} target="_blank" rel="noopener noreferrer"
                  className="text-slate-200 hover:text-blue-400 transition">
                  {a.title}
                </a>
                <span className="text-xs text-slate-500 whitespace-nowrap">{a.date}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-6">
          <h2 className="text-lg font-bold text-white mb-4">Links</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {links.map(({ label, href }) => (
              <a key={label} href={href}
                target={href.startsWith('/') ? '_self' : '_blank'} rel="noopener noreferrer"
                className="bg-slate-800/30 border border-slate-700/50 rounded-lg px-4 py-3 text-sm font-semibold text-slate-300 hover:bg-slate-800/50 hover:border-blue-500/30 hover:text-blue-400 transition">
                {label}
              </a>
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-4">
            To get a new page indexed, use URL inspection in Search Console and click Request indexing.
          </p>
        </div>
      </div>
    </div>
  );
}
