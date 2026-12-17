import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Skeleton } from '@linearbits/sdk/ui';
import { MemoryRouteBoundary } from '@memory/chrome/MemoryRouteBoundary';
import { MemorySystemStrip } from '@memory/chrome/MemorySystemStrip';

const CityPage = lazy(() => import('./pages/CityPage'));
const RoomLibraryPage = lazy(() => import('./pages/RoomLibraryPage'));
const RoomDetailPage = lazy(() => import('./pages/RoomDetailPage'));
const GrammarPage = lazy(() => import('./pages/GrammarPage'));

function CityLoading() {
  return (
    <div className="p-6" role="status" aria-label="Loading Big O City">
      <Skeleton className="h-64 w-full" />
    </div>
  );
}

export function CityApp() {
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <MemorySystemStrip activeHref={pathname} />
      <MemoryRouteBoundary label="Big O City">
        <Suspense fallback={<CityLoading />}>
          <Routes>
            <Route path="/learn/memory/city" element={<CityPage />} />
            <Route path="/learn/memory/city/rooms" element={<RoomLibraryPage />} />
            <Route path="/learn/memory/city/rooms/:slug" element={<RoomDetailPage />} />
            <Route path="/learn/memory/city/grammar" element={<GrammarPage />} />
            <Route path="*" element={<Navigate to="/learn/memory/city" replace />} />
          </Routes>
        </Suspense>
      </MemoryRouteBoundary>
    </div>
  );
}

export default CityApp;
