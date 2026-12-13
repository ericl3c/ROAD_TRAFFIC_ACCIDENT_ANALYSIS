import { useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import FilterBar from '../components/FilterBar.jsx';
import { Async, Card } from '../components/ui.jsx';
import { SeverityPie, SeverityStack, SimpleBar, SimpleLine } from '../charts/Charts.jsx';

const Chart = ({ title, url, params, render }) => {
  const s = useFetch(url, params);
  return <Card title={title}><Async state={s}>{render}</Async></Card>;
};

export default function Analytics() {
  const [params, setParams] = useState({});
  const p = Object.fromEntries(Object.entries(params).filter(([k, v]) => k !== 'page' && v !== ''));
  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Collision Analytics</h1>
      <Card className="mb-4"><FilterBar entity="collision" params={params} setParams={setParams} search={false}
        only={['COLLISION_YEAR', 'COLLISION_SEVERITY', 'POLICE_FORCE', 'URBAN_OR_RURAL_AREA', 'LIGHT_CONDITIONS', 'WEATHER_CONDITIONS']} /></Card>
      <div className="grid gap-4 lg:grid-cols-2">
        <Chart title="Collisions by year" url="/analytics/collisions-by-year" params={p} render={(d) => <SimpleBar data={d} x="YR" y="TOTAL" />} />
        <Chart title="Collisions by severity" url="/analytics/severity" params={p} render={(d) => <SeverityPie data={d} />} />
        <Chart title="Casualties by year" url="/analytics/casualties-by-year" params={p} render={(d) => <SimpleLine data={d} x="YR" y="TOTAL" color="#b3261e" />} />
        <Chart title="Average casualty age by year" url="/analytics/avg-age-by-year" params={p} render={(d) => <SimpleLine data={d} x="YR" y="AVG_AGE" color="#3c8d6e" />} />
        <Chart title="Vehicles by type" url="/analytics/vehicles-by-type" params={p} render={(d) => <SimpleBar data={d} x="LABEL" y="TOTAL" color="#3c8d6e" />} />
        <Chart title="Severity comparison by year" url="/analytics/severity-by-year" params={p} render={(d) => <SeverityStack rows={d} />} />
      </div>
    </div>
  );
}
