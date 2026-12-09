import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Manages fullscreen mode using the native Fullscreen API with a pseudo-fullscreen fallback.
 */
export function useFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const nativeActiveRef = useRef(false);

  useEffect(() => {
    const onFullscreenChange = () => {
      const hasNative = Boolean(document.fullscreenElement);
      if (hasNative) {
        nativeActiveRef.current = true;
        setIsFullscreen(true);
      } else if (nativeActiveRef.current) {
        nativeActiveRef.current = false;
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const enterFullscreen = useCallback(async () => {
    setIsFullscreen(true);
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        nativeActiveRef.current = true;
      }
    } catch {
      // Pseudo-fullscreen remains active when browser blocks native fullscreen.
      nativeActiveRef.current = false;
    }
  }, []);

  const exitFullscreen = useCallback(async () => {
    setIsFullscreen(false);
    nativeActiveRef.current = false;
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore exit errors if already exited.
    }
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (isFullscreen) {
      exitFullscreen();
    } else {
      enterFullscreen();
    }
  }, [isFullscreen, enterFullscreen, exitFullscreen]);

  return {
    isFullscreen,
    enterFullscreen,
    exitFullscreen,
    toggleFullscreen,
  };
}
