import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import type { UniverseChapter } from '../../types/portfolio';
import { UniverseFallback } from './UniverseFallback';

const LazyUniverseScene = lazy(() => import('./UniverseScene'));

interface UniverseCanvasProps {
  theme: 'light' | 'dark';
  activeChapter: UniverseChapter;
  activeSkillIndex: number;
  activeProjectIndex: number;
  pulseCount: number;
  touchDeltaRef: React.MutableRefObject<{ vx: number; vy: number }>;
  scrollVelocityRef: React.MutableRefObject<number>;
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('nowebgl') === '1') return false;
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export const UniverseCanvas: React.FC<UniverseCanvasProps> = ({
  theme,
  activeChapter,
  activeSkillIndex,
  activeProjectIndex,
  pulseCount,
  touchDeltaRef,
  scrollVelocityRef,
}) => {
  const [webglAvailable, setWebglAvailable] = useState<boolean>(() => detectWebGLSupport());
  const [sceneReady, setSceneReady] = useState(false);

  const handleContextLost = useCallback(() => {
    setWebglAvailable(false);
    setSceneReady(false);
  }, []);

  const handleReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  useEffect(() => {
    if (!webglAvailable) setSceneReady(false);
  }, [webglAvailable]);

  return (
    <div className="universe-canvas-layer" aria-hidden="true">
      {/* Static gallery fallback renders immediately and persists if WebGL is unavailable */}
      {(!webglAvailable || !sceneReady) && (
        <UniverseFallback theme={theme} activeChapter={activeChapter} />
      )}

      {webglAvailable && (
        <Suspense fallback={null}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              opacity: sceneReady ? 1 : 0,
              transition: 'opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <LazyUniverseScene
              theme={theme}
              activeChapter={activeChapter}
              activeSkillIndex={activeSkillIndex}
              activeProjectIndex={activeProjectIndex}
              pulseCount={pulseCount}
              touchDeltaRef={touchDeltaRef}
              scrollVelocityRef={scrollVelocityRef}
              onContextLost={handleContextLost}
              onReady={handleReady}
            />
          </div>
        </Suspense>
      )}
    </div>
  );
};
