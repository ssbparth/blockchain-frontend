import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import { DashboardLayout } from './pages/dashboard/Layout';
import { Overview } from './pages/dashboard/Overview';
import { Documents } from './pages/dashboard/Documents';
import { Assets } from './pages/dashboard/Assets';
import { Guardians } from './pages/dashboard/Guardians';
import { Audit } from './pages/dashboard/Audit';
import { AssistantPage } from './pages/dashboard/AssistantPage';
import { FloatingAssistant } from './components/ai/FloatingAssistant';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="documents" element={<Documents />} />
          <Route path="assets" element={<Assets />} />
          <Route path="guardians" element={<Guardians />} />
          <Route path="audit" element={<Audit />} />
          <Route path="ai" element={<AssistantPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <FloatingAssistant />
    </BrowserRouter>
  );
}

export default App;
