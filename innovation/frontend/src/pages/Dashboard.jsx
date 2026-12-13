import useFetch from '../hooks/useFetch.js';
import { Async, Card, StatCard } from '../components/ui.jsx';
import { SeverityPie, SimpleBar, SimpleLine } from '../charts/Charts.jsx';

export default function Dashboard() {
  const s = useFetch('/dashboard/summary');
  return (
    <div>
      <h1 className="mb-1 text-2xl font-semibold">Dashboard</h1>
      <p className="mb-5 text-sm text-road/70">Figures below are read live from the Oracle database.</p>
      <Async state={s} isEmpty={(d) => !d}>{(d) => (
        <div className="space-y-4">
          {d.warnings?.length > 0 && <div className="rounded border border-sign bg-sign/10 p-3 text-sm">Some sections could not load: {d.warnings.join(' | ')}</div>}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Total collisions" value={d.totals.COLLISIONS.toLocaleString()} />
            <StatCard label="Total vehicles" value={d.totals.VEHICLES.toLocaleString()} />
            <StatCard label="Total casualties" value={d.totals.CASUALTIES.toLocaleString()} />
            <StatCard label="Average casualty age" value={d.avgCasualtyAge?.value} hint={`Source: ${d.avgCasualtyAge?.source}`} />
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <Card title="Collisions by year">{d.yearly && <SimpleBar data={d.yearly} x="YR" y="TOTAL" />}</Card>
            <Card title="Collision severity">{d.severity && <SeverityPie data={d.severity} />}</Card>
            <Card title="Casualties by severity">{d.casualtiesBySeverity && <SeverityPie data={d.casualtiesBySeverity} />}</Card>
            <Card title="Vehicles by type (top 12)">{d.vehiclesByType && <SimpleBar data={d.vehiclesByType} x="LABEL" y="TOTAL" color="#3c8d6e" />}</Card>
          </div>
        </div>)}</Async>
    </div>
  );
}
