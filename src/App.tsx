import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Campaign from './pages/Campaign';
import Campaigns from './pages/dashboard/Campaigns';
import Analytics from './pages/dashboard/Analytics';
import Leads from './pages/dashboard/Leads';
import Models from './pages/dashboard/Models';
import Settings from './pages/dashboard/Settings';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
        </Route>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="campaigns" element={<Campaigns />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="leads" element={<Leads />} />
          <Route path="models" element={<Models />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="/campaign/:slug" element={<Campaign />} />
      </Routes>
    </Router>
  );
}
