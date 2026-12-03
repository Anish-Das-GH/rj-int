import { Suspense, lazy } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';

const CreateLead = lazy(() => import('./pages/CreateLead'));

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4F6F9] text-sm font-medium text-slate-500">
      Loading...
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/enquiry" element={<CreateLead />} />
            <Route
              path="/create-lead"
              element={<Navigate to="/enquiry" replace />}
            />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
  );
}
