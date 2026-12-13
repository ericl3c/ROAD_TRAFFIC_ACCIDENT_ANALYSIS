import { useState } from 'react';
import { nice } from '../services/labels.js';

const fmt = (v) => (v === null || v === undefined ? '—' : typeof v === 'string' && /^\d{4}-\d\d-\d\dT/.test(v) ? v.slice(0, 16).replace('T', ' ') : String(v));

// Columns come from the real query result, so nothing is hard-coded.
export default function DataTable({ rows, maxCols = 9, onRowClick, actions }) {
  const [all, setAll] = useState(false);
  const keys = Object.keys(rows[0] || {});
  const shown = all ? keys : keys.slice(0, maxCols);
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-road/20 text-xs text-road/70">
            <tr>{shown.map((k) => <th key={k} className="whitespace-nowrap px-2 py-2 font-medium">{nice(k)}</th>)}{actions && <th />}</tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} onClick={() => onRowClick?.(r)} className="border-b border-road/10 hover:bg-paper cursor-pointer">
                {shown.map((k) => <td key={k} className="whitespace-nowrap px-2 py-2">{fmt(r[k])}</td>)}
                {actions && <td className="px-2 py-1" onClick={(e) => e.stopPropagation()}>{actions(r)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {keys.length > maxCols && (
        <button className="mt-2 text-xs underline" onClick={() => setAll(!all)}>{all ? 'Show fewer columns' : `Show all ${keys.length} columns`}</button>
      )}
    </div>
  );
}
export { fmt };
