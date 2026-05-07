import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/layout/Navbar';
import LandingPage from './pages/LandingPage';
import SimulationPage from './pages/SimulationPage';
import DashboardPage from './pages/DashboardPage';
import DataPage from './pages/DataPage';
import SolutionPage from './pages/SolutionPage';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/solution" element={<SolutionPage />} />
          <Route path="/simulation" element={<SimulationPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/data" element={<DataPage />} />
        </Routes>
      </AppProvider>
    </BrowserRouter>
  );
}
