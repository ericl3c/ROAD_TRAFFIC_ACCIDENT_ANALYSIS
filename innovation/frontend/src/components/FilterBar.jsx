import useFetch from '../hooks/useFetch.js';
import { nice, sevLabel } from '../services/labels.js';
import { Btn } from './ui.jsx';

// Drop-downs are built from DISTINCT values that exist in the database.
export default function FilterBar({ entity, params, setParams, search = true, only }) {
  const { data } = useFetch(`/meta/filters/${entity}`);
  const set = (k, v) => setParams({ ...params, [k]: v, page: 1 });
  const cols = Object.keys(data || {}).filter((c) => !only || only.includes(c));
  return (
    <div className="mb-4 flex flex-wrap items-end gap-3">
      {search && (
        <label className="text-xs">Search collision index
          <input className="mt-1 block w-52 rounded border border-road/25 bg-white px-2 py-1.5 text-sm" value={params.q || ''}
            onChange={(e) => set('q', e.target.value)} placeholder="e.g. 2023…" />
        </label>
      )}
      {cols.map((c) => (
        <label key={c} className="text-xs">{nice(c)}
          <select className="mt-1 block rounded border border-road/25 bg-white px-2 py-1.5 text-sm"
            value={params[c.toLowerCase()] ?? ''} onChange={(e) => set(c.toLowerCase(), e.target.value)}>
            <option value="">All</option>
            {data[c].map((v) => <option key={v} value={v}>{/SEVERITY/.test(c) ? `${sevLabel(v)} (${v})` : String(v)}</option>)}
          </select>
        </label>
      ))}
      <Btn onClick={() => setParams({ page: 1, pageSize: params.pageSize })}>Clear filters</Btn>
    </div>
  );
}
