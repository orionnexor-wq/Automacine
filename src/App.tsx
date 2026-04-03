import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Budget from './pages/Budget';
import Providers from './pages/Providers';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/presupuesto" element={<Budget />} />
          <Route path="/proveedores" element={<Providers />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
