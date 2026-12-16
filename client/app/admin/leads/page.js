'use client';
import { useEffect, useState } from 'react';
import { useAdmin } from '@/components/admin/AdminShell';

export default function Leads() {
  const { api } = useAdmin();
  const [leads, setLeads] = useState([]);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('all');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () =>
    api('/leads')
      .then((d) => setLeads(d.leads))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  function changeStatus(id, value) {
    setError('');
    api(`/leads/${id}`, 'PATCH', { status: value }).then(load).catch((e) => setError(e.message));
  }

  const shown = leads.filter((l) => {
    const text = [l.name, l.email, l.phone, l.service, l.message].join(' ').toLowerCase();
    return text.includes(q.toLowerCase()) && (status === 'all' || l.status === status);
  });

  return (
    <>
      <h1 className="mb-6 text-2xl font-extrabold">Leads ({leads.length})</h1>
      {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="mb-4 flex flex-wrap gap-3">
        <input className="rounded-lg border bg-white p-2 text-sm" placeholder="Search leads…"
               value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="rounded-lg border bg-white p-2 text-sm" value={status}
                onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All statuses</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b bg-brand-50">
              {['Date', 'Name', 'Phone', 'Email', 'Service', 'Region', 'Message', 'Status'].map((h) => (
                <th key={h} className="p-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading && <tr><td className="p-4 text-gray-500" colSpan={8}>Loading…</td></tr>}
            {!loading && shown.length === 0 && (
              <tr><td className="p-4 text-gray-500" colSpan={8}>No leads found.</td></tr>
            )}
            {shown.map((l) => (
              <tr key={l._id} className="border-b align-top last:border-b-0">
                <td className="p-3">{new Date(l.createdAt).toLocaleDateString('en-IN')}</td>
                <td className="p-3 font-medium">{l.name}</td>
                <td className="p-3">{l.phone}</td>
                <td className="p-3">{l.email}</td>
                <td className="p-3">{l.service}</td>
                <td className="p-3">{l.region}</td>
                <td className="p-3">{l.message}</td>
                <td className="p-3">
                  <select value={l.status} onChange={(e) => changeStatus(l._id, e.target.value)}>
                    <option value="new">new</option>
                    <option value="contacted">contacted</option>
                    <option value="closed">closed</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}