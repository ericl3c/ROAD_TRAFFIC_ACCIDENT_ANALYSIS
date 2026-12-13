import { Card } from '../components/ui.jsx';

export default function About() {
  return (
    <div className="max-w-3xl">
      <h1 className="mb-4 text-2xl font-semibold">About Project</h1>
      <Card>
        <p className="mb-3 text-sm leading-6">ROAD_TRAFFIC_ACCIDENT_ANALYSIS is the Phase VII innovation for INSY 8311, Database Development with PL/SQL, at Adventist University of Central Africa (AUCA). It replaces Power BI with a web application that reads the real Oracle 19c pluggable database.</p>
        <dl className="grid grid-cols-[9rem_1fr] gap-y-1 text-sm">
          <dt className="text-road/60">Student</dt><dd>Shema Eric (20252SEN321), Group B</dd>
          <dt className="text-road/60">Data</dt><dd>UK Department for Transport STATS19 collisions, vehicles and casualties</dd>
          <dt className="text-road/60">Frontend</dt><dd>React, Vite, Tailwind CSS, Recharts</dd>
          <dt className="text-road/60">Backend</dt><dd>Node.js, Express, node-oracledb</dd>
          <dt className="text-road/60">Database</dt><dd>Oracle 19c, PL/SQL procedures, triggers and audit log</dd>
        </dl>
        <p className="mt-4 text-sm leading-6">Business and security rules stay inside Oracle. The API only calls the existing procedures and reads data with bind variables.</p>
      </Card>
    </div>
  );
}
