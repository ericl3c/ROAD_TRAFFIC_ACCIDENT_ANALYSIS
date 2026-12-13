import { Route, Routes } from 'react-router-dom';
import AppLayout from './layouts/AppLayout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Analytics from './pages/Analytics.jsx';
import Collisions from './pages/Collisions.jsx';
import { Vehicles, Casualties } from './pages/Records.jsx';
import Audit from './pages/Audit.jsx';
import About from './pages/About.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="collisions" element={<Collisions />} />
        <Route path="vehicles" element={<Vehicles />} />
        <Route path="casualties" element={<Casualties />} />
        <Route path="audit" element={<Audit />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<p>Page not found.</p>} />
      </Route>
    </Routes>
  );
}
