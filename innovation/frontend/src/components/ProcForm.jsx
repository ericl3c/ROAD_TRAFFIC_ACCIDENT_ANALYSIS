import { useEffect, useState } from 'react';
import api from '../services/api.js';
import useFetch from '../hooks/useFetch.js';
import { Async, Btn, ConfirmDialog, ErrorBox, Modal } from './ui.jsx';

// The form fields are generated from the REAL parameters of the Oracle procedure.
export default function ProcForm({ mode, row, keyColumn, onClose, onDone }) {
  const update = mode === 'update';
  const sig = useFetch(`/procedures/${mode}`);
  const [vals, setVals] = useState({});
  const [ask, setAsk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    if (!sig.data || !row) return;
    const v = {};
    sig.data.arguments.forEach((a) => {
      const x = row[a.key.toUpperCase()];
      if (x !== undefined && x !== null) v[a.key] = a.dataType === 'DATE' ? String(x).slice(0, 10) : x;
    });
    setVals(v);
  }, [sig.data, row]);

  const submit = async () => {
    setBusy(true); setErr(null);
    const body = Object.fromEntries(Object.entries(vals).filter(([, v]) => v !== '' && v !== undefined));
    try {
      const res = update ? await api.put(`/collisions/${encodeURIComponent(row[keyColumn])}`, body) : await api.post('/collisions', body);
      setMsg(`Saved by ${res.procedure}.`); setAsk(false); onDone();
    } catch (e) { setErr(e.message); setAsk(false); } finally { setBusy(false); }
  };

  return (
    <Modal title={update ? 'Update collision' : 'Register collision'} wide onClose={onClose}>
      <p className="mb-3 text-sm text-road/70">Saved through the Oracle procedure. Oracle checks every business and security rule.</p>
      <Async state={sig}>{(d) => (
        <div>
          <div className="grid gap-3 md:grid-cols-3">
            {d.arguments.filter((a) => a.inOut !== 'OUT').map((a) => (
              <label key={a.key} className="text-xs">{a.key.replace(/_/g, ' ')}{a.required ? ' *' : ''}
                <input className="mt-1 block w-full rounded border border-road/25 px-2 py-1.5 text-sm disabled:bg-paper"
                  type={a.dataType === 'DATE' ? 'date' : ['NUMBER', 'FLOAT', 'INTEGER'].includes(a.dataType) ? 'number' : 'text'}
                  disabled={update && a.key === 'collision_index'} value={vals[a.key] ?? ''}
                  onChange={(e) => setVals({ ...vals, [a.key]: e.target.value })} />
              </label>))}
          </div>
          {err && <div className="mt-3"><ErrorBox message={err} /></div>}
          {msg && <p className="mt-3 rounded border border-slight/40 bg-slight/10 p-3 text-sm">{msg}</p>}
          <div className="mt-4 flex justify-end gap-2">
            <Btn onClick={onClose}>Close</Btn><Btn kind="primary" onClick={() => setAsk(true)}>{update ? 'Save changes' : 'Register collision'}</Btn>
          </div>
        </div>)}</Async>
      {ask && <ConfirmDialog title="Please confirm" busy={busy} onCancel={() => setAsk(false)} onConfirm={submit}
        message={update ? 'Update this collision in the Oracle database?' : 'Add this collision to the Oracle database?'} />}
    </Modal>
  );
}
