import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProfileFrame } from './ProfileFrame.jsx';

/**
 * Circular infinite horizontal carousel for switching between multiple profiles.
 */
export function ProfileCarousel({
  profiles,
  profile,
  slideState,
  isFullscreen,
  modalState,
  onNavigate,
  onSelectProfile,
  frameProps,
}) {
  const swipeStartRef = useRef(null);
  const hasMultiple = profiles.length > 1;

  return (
    <>
      <div
        className="relative w-full overflow-hidden flex items-center justify-center"
        onPointerDown={(e) => {
          if (!hasMultiple || modalState) return;
          if (e.target.closest('.cell, .car, .ov, .story, button, input, textarea, [contenteditable]')) {
            return;
          }
          swipeStartRef.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (swipeStartRef.current === null) return;
          const dx = e.clientX - swipeStartRef.current;
          swipeStartRef.current = null;
          if (Math.abs(dx) > 60) {
            onNavigate(dx < 0 ? 1 : -1);
          }
        }}
        onPointerCancel={() => {
          swipeStartRef.current = null;
        }}
      >
        {hasMultiple && !modalState && (
          <button
            type="button"
            aria-label="Perfil anterior"
            title="Perfil anterior (←)"
            onClick={() => onNavigate(-1)}
            className={`hidden md:grid place-items-center absolute left-3 z-20 w-9 h-9 rounded-full bg-[#0008] text-white transition-opacity ${
              isFullscreen ? 'opacity-20 hover:opacity-100' : 'opacity-70 hover:opacity-100'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div className="relative w-full flex justify-center">
          {slideState?.outgoing && (
            <div
              key={`out-${slideState.outgoing.id}`}
              className={`absolute inset-0 flex justify-center pointer-events-none ${
                slideState.dir === 'next' ? 'anim-slide-out-left' : 'anim-slide-out-right'
              }`}
            >
              <ProfileFrame {...frameProps} profile={slideState.outgoing} modalState={null} readOnly />
            </div>
          )}

          <div
            key={`in-${profile.id}`}
            className={`w-full flex justify-center ${
              slideState?.dir === 'next'
                ? 'anim-slide-in-right'
                : slideState?.dir === 'prev'
                  ? 'anim-slide-in-left'
                  : ''
            }`}
          >
            <ProfileFrame {...frameProps} profile={profile} modalState={modalState} />
          </div>
        </div>

        {hasMultiple && !modalState && (
          <button
            type="button"
            aria-label="Siguiente perfil"
            title="Siguiente perfil (→)"
            onClick={() => onNavigate(1)}
            className={`hidden md:grid place-items-center absolute right-3 z-20 w-9 h-9 rounded-full bg-[#0008] text-white transition-opacity ${
              isFullscreen ? 'opacity-20 hover:opacity-100' : 'opacity-70 hover:opacity-100'
            }`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {hasMultiple && !isFullscreen && (
        <div className="flex justify-center items-center gap-1.5 pb-3">
          {profiles.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-label={`Ir a perfil ${p.user}`}
              onClick={() => onSelectProfile(p.id)}
              className={`h-2 rounded-full transition-all ${
                p.id === profile.id ? 'w-5 bg-[#0095f6]' : 'w-2 bg-[#8886]'
              }`}
            />
          ))}
        </div>
      )}
    </>
  );
}
