import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const links = [
  ['/', 'Dashboard'], ['/analytics', 'Collision Analytics'], ['/collisions', 'Collisions'],
  ['/vehicles', 'Vehicles'], ['/casualties', 'Casualties'], ['/audit', 'Audit Monitoring'], ['/about', 'About Project'],
];
export default function AppLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen md:flex">
      <header className="flex items-center justify-between bg-road px-4 py-3 text-white md:hidden">
        <span className="font-semibold">Road Traffic Analysis</span>
        <button onClick={() => setOpen(!open)} className="rounded border border-white/30 px-2 py-1 text-sm" aria-expanded={open}>Menu</button>
      </header>
      <aside className={`${open ? 'block' : 'hidden'} bg-road text-white md:block md:w-60 md:shrink-0`}>
        <div className="hidden px-5 py-6 md:block">
          <p className="text-lg font-semibold leading-tight">Road Traffic<br />Accident Analysis</p>
          <p className="mt-1 text-xs text-white/60">Live from Oracle 19c</p>
        </div>
        <nav className="flex flex-col pb-4">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}
              className={({ isActive }) => `border-l-4 px-5 py-2.5 text-sm ${isActive ? 'border-sign bg-white/10 font-medium' : 'border-transparent text-white/75 hover:bg-white/5'}`}>
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-8"><Outlet /></main>
    </div>
  );
}
