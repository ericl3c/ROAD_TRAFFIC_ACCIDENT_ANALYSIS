import { useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import DataTable from '../components/DataTable.jsx';
import { Async, Card, Pagination, StatCard } from '../components/ui.jsx';

export default function Audit() {
  const [params, setParams] = useState({ page: 1, pageSize: 20 });
  const s = useFetch('/audit-logs', params);
  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Audit Monitoring</h1>
      <Async state={s} isEmpty={(d) => !d}>{(d) => !d.available ? (
        <Card><p className="text-sm">{d.message}</p></Card>
      ) : (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Audit events" value={d.summary.TOTAL?.toLocaleString()} />
            <StatCard label="Denied operations" value={d.summary.DENIED ?? '—'} />
            <StatCard label="Allowed operations" value={d.summary.ALLOWED ?? '—'} />
          </div>
          <Card>
            <label className="mb-3 block text-xs">Result
              <select className="mt-1 block rounded border border-road/25 bg-white px-2 py-1.5 text-sm" value={params.result || ''}
                onChange={(e) => setParams({ ...params, result: e.target.value, page: 1 })}>
                <option value="">All</option><option>ALLOWED</option><option>DENIED</option>
              </select>
            </label>
            {d.data.length ? <DataTable rows={d.data} maxCols={12} /> : <p className="p-4 text-sm text-road/60">No audit events match.</p>}
            <Pagination pagination={d.pagination} onPage={(page) => setParams({ ...params, page })} />
          </Card>
        </div>)}</Async>
    </div>
  );
}
