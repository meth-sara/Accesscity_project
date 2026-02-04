
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { Layout } from './components/Layout';
import { MapPage } from './features/map/MapPage';
import { CameraPage } from './features/ai/CameraPage';
import { ReportPage } from './features/report/ReportPage';
import { GuardianPage } from './features/guardian/GuardianPage';

const App: React.FC = () => {
  return (
    <AccessibilityProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<MapPage />} />
            <Route path="/camera" element={<CameraPage />} />
            <Route path="/report" element={<ReportPage />} />
            <Route path="/guardian" element={<GuardianPage />} />
          </Routes>
        </Layout>
      </Router>
    </AccessibilityProvider>
  );
};

export default App;
