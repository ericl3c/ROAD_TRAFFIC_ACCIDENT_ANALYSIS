import { useState } from 'react';
import EntityPage from '../components/EntityPage.jsx';
import ProcForm from '../components/ProcForm.jsx';
import { Btn } from '../components/ui.jsx';

export default function Collisions() {
  const [form, setForm] = useState(null); // {mode,row,keyColumn}
  const [tick, setTick] = useState(0);
  return (
    <>
      <EntityPage title="Collisions" entity="collision" endpoint="collisions" tick={tick}
        toolbar={<Btn kind="primary" onClick={() => setForm({ mode: 'register' })}>Register collision</Btn>}
        actions={(row, meta) => <Btn onClick={() => setForm({ mode: 'update', row, keyColumn: meta.keyColumn })}>Edit</Btn>} />
      {form && <ProcForm {...form} onClose={() => setForm(null)} onDone={() => setTick(tick + 1)} />}
    </>
  );
}
