import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { sevColor, sevLabel } from '../services/labels.js';

const H = 270;
const axis = { fontSize: 12, fill: '#5b6b73' };
const wrap = (c) => <ResponsiveContainer width="100%" height={H}>{c}</ResponsiveContainer>;

export const SimpleBar = ({ data, x, y, color = '#1b2f38' }) => wrap(
  <BarChart data={data}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey={x} tick={axis} /><YAxis tick={axis} />
    <Tooltip /><Bar dataKey={y} fill={color} radius={[3, 3, 0, 0]} /></BarChart>);

export const SimpleLine = ({ data, x, y, color = '#1b2f38' }) => wrap(
  <LineChart data={data}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey={x} tick={axis} /><YAxis tick={axis} domain={['auto', 'auto']} />
    <Tooltip /><Line type="monotone" dataKey={y} stroke={color} strokeWidth={2.5} dot={{ r: 3 }} /></LineChart>);

export const SeverityPie = ({ data }) => wrap(
  <PieChart><Pie data={data.map((d) => ({ name: sevLabel(d.SEVERITY), value: d.TOTAL, raw: d.SEVERITY }))} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95}>
    {data.map((d) => <Cell key={d.SEVERITY} fill={sevColor(d.SEVERITY)} />)}</Pie><Tooltip /><Legend /></PieChart>);

// rows: [{YR, SEVERITY, TOTAL}] -> one bar per year, stacked by severity
export function SeverityStack({ rows }) {
  const sev = [...new Set(rows.map((r) => r.SEVERITY))];
  const byYear = {};
  rows.forEach((r) => { byYear[r.YR] ??= { YR: r.YR }; byYear[r.YR][sevLabel(r.SEVERITY)] = r.TOTAL; });
  return wrap(
    <BarChart data={Object.values(byYear)}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="YR" tick={axis} /><YAxis tick={axis} />
      <Tooltip /><Legend />{sev.map((s) => <Bar key={s} dataKey={sevLabel(s)} stackId="a" fill={sevColor(s)} />)}</BarChart>);
}
