import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Skeleton } from '@linearbits/sdk/ui';
import { MemoryRouteBoundary } from '@memory/chrome/MemoryRouteBoundary';
import { MemorySystemStrip } from '@memory/chrome/MemorySystemStrip';

const PalacesPage = lazy(() => import('./pages/PalacesPage'));
const PlayPalacePage = lazy(() => import('./pages/PlayPalacePage'));

function PalacesLoading() {
  return (
    <div className="p-6" role="status" aria-label="Loading Memory Palaces">
      <Skeleton className="h-64 w-full" />
    </div>
  );
}

export function PalacesApp() {
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <MemorySystemStrip activeHref={pathname} />
      <MemoryRouteBoundary label="Memory Palaces">
        <Suspense fallback={<PalacesLoading />}>
          <Routes>
            <Route path="/learn/memory/palaces" element={<PalacesPage />} />
            <Route path="/learn/memory/palaces/play/:worldId" element={<PlayPalacePage />} />
            <Route path="*" element={<Navigate to="/learn/memory/palaces" replace />} />
          </Routes>
        </Suspense>
      </MemoryRouteBoundary>
    </div>
  );
}

export default PalacesApp;
