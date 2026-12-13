import { useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import FilterBar from './FilterBar.jsx';
import DataTable from './DataTable.jsx';
import { Async, Card, Modal, Pagination } from './ui.jsx';
import { fmt } from './DataTable.jsx';

function Related({ id }) {
  const s = useFetch(id ? `/collisions/${encodeURIComponent(id)}` : null);
  return (
    <div className="mt-5">
      <h3 className="mb-2 text-sm font-semibold">Related collision</h3>
      <Async state={s}>{(d) => (
        <div className="space-y-4">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm md:grid-cols-3">
            {Object.entries(d.collision).slice(0, 12).map(([k, v]) => (
              <div key={k}><dt className="text-xs text-road/60">{k.toLowerCase().replace(/_/g, ' ')}</dt><dd>{fmt(v)}</dd></div>))}
          </dl>
          <p className="text-sm">{d.vehicles.length} vehicle(s) and {d.casualties.length} casualty record(s) in this collision.</p>
        </div>)}</Async>
    </div>
  );
}

// One reusable page for collisions / vehicles / casualties
export default function EntityPage({ title, entity, endpoint, toolbar, actions, tick = 0, showRelated = true }) {
  const [params, setParams] = useState({ page: 1, pageSize: 20 });
  const [row, setRow] = useState(null);
  const state = useFetch(`/${endpoint}`, params, tick);
  const key = state.data?.meta?.keyColumn;
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">{title}</h1>{toolbar}
      </div>
      <Card>
        <FilterBar entity={entity} params={params} setParams={setParams} />
        <Async state={state} isEmpty={(d) => !d?.data?.length}>
          {(d) => (<>
            <DataTable rows={d.data} onRowClick={setRow} actions={actions && ((r) => actions(r, d.meta))} />
            <Pagination pagination={d.pagination} onPage={(p) => setParams({ ...params, page: p })} />
          </>)}
        </Async>
      </Card>
      {row && (
        <Modal title={`${title.replace(/s$/, '')} details`} wide onClose={() => setRow(null)}>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm md:grid-cols-4">
            {Object.entries(row).map(([k, v]) => (
              <div key={k}><dt className="text-xs text-road/60">{k.toLowerCase().replace(/_/g, ' ')}</dt><dd className="break-words">{fmt(v)}</dd></div>))}
          </dl>
          {showRelated && key && <Related id={row[key]} />}
        </Modal>
      )}
    </div>
  );
}
