import { useCallback, useEffect, useRef, useState } from 'react';
import { Minimize2 } from 'lucide-react';
import { ProfileCarousel } from './components/ProfileCarousel.jsx';
import { Toast } from './components/Toast.jsx';
import { Toolbar } from './components/Toolbar.jsx';
import { downloadProfileHtml } from './export/exportHtml.js';
import { useFullscreen } from './hooks/useFullscreen.js';
import { useProfileStore } from './hooks/useProfileStore.js';

export function App() {
  const {
    profiles,
    activeIndex,
    profile,
    toastMsg,
    toast,
    updateProfile,
    setActiveProfile,
    stepProfile,
    createNewProfile,
    duplicateActiveProfile,
    deleteProfile,
    resetProfile,
  } = useProfileStore();
  const { isFullscreen, enterFullscreen, exitFullscreen } = useFullscreen();
  const [tab, setTab] = useState(0);
  const [modalState, setModalState] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [slideState, setSlideState] = useState(null);
  const slideTimerRef = useRef(null);

  useEffect(() => {
    if (!profile) return;
    document.body.className = profile.dark ? 'dk' : '';
  }, [profile]);

  useEffect(() => {
    const updateZoom = () => {
      if (!profile) return;
      if (profile.mode !== 'pc') {
        setZoom(1);
        return;
      }
      const wFactor = (window.innerWidth - 16) / 1155;
      const hFactor = isFullscreen ? (window.innerHeight - 16) / 820 : 1;
      setZoom(Math.min(1, wFactor, hFactor));
    };
    updateZoom();
    window.addEventListener('resize', updateZoom);
    return () => window.removeEventListener('resize', updateZoom);
  }, [profile, isFullscreen]);

  const startSlide = useCallback((dir, outgoing) => {
    clearTimeout(slideTimerRef.current);
    setModalState(null);
    setSlideState({ dir, outgoing });
    slideTimerRef.current = setTimeout(() => setSlideState(null), 290);
  }, []);

  const navigateProfile = useCallback(
    (delta) => {
      if (!profile || profiles.length <= 1) return;
      startSlide(delta > 0 ? 'next' : 'prev', profile);
      stepProfile(delta);
    },
    [profile, profiles.length, startSlide, stepProfile]
  );

  const selectProfileAnimated = useCallback(
    (id) => {
      if (!profile || id === profile.id) return;
      const targetIdx = profiles.findIndex((p) => p.id === id);
      if (targetIdx === -1) return;
      startSlide(targetIdx > activeIndex ? 'next' : 'prev', profile);
      setActiveProfile(id);
    },
    [profile, profiles, activeIndex, startSlide, setActiveProfile]
  );

  useEffect(() => () => clearTimeout(slideTimerRef.current), []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (modalState) setModalState(null);
        else if (isFullscreen) exitFullscreen();
        return;
      }
      if (modalState || profiles.length <= 1) return;
      const el = document.activeElement;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        navigateProfile(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        navigateProfile(-1);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [modalState, isFullscreen, exitFullscreen, profiles.length, navigateProfile]);

  const closeModal = useCallback(() => setModalState(null), []);
  const handleOpenPost = useCallback((postId) => setModalState({ type: 'post', id: postId }), []);

  const handleReorderPosts = useCallback(
    (fromId, toId) => {
      updateProfile((p) => {
        const posts = [...p.posts];
        const i = posts.findIndex((item) => item.id === fromId);
        const j = posts.findIndex((item) => item.id === toId);
        if (i === -1 || j === -1) return p;
        const [moved] = posts.splice(i, 1);
        posts.splice(j, 0, moved);
        return { ...p, posts };
      });
    },
    [updateProfile]
  );

  const handleExportHtml = useCallback(() => {
    if (!profile) return;
    const filename = downloadProfileHtml(profile);
    toast(`Exportado: ${filename}`);
  }, [profile, toast]);

  if (!profile) {
    return <Toast message={toastMsg} />;
  }

  return (
    <div className={isFullscreen ? 'min-h-screen flex flex-col justify-center items-center p-0 m-0' : ''}>
      {!isFullscreen && (
        <Toolbar
          profiles={profiles}
          activeIndex={activeIndex}
          profile={profile}
          updateProfile={updateProfile}
          onSelectProfile={selectProfileAnimated}
          onStepProfile={navigateProfile}
          onNewProfile={createNewProfile}
          onDuplicateProfile={duplicateActiveProfile}
          onDeleteProfile={deleteProfile}
          onEnterFullscreen={enterFullscreen}
          onExportHtml={handleExportHtml}
          onReset={resetProfile}
        />
      )}

      {isFullscreen && (
        <button
          type="button"
          aria-label="Salir de pantalla completa"
          title="Salir de pantalla completa (Esc)"
          onClick={exitFullscreen}
          className="fixed top-3 right-3 z-30 rounded-full p-2.5 bg-[#000a] text-white opacity-25 hover:opacity-100 focus:opacity-100 transition-opacity"
        >
          <Minimize2 className="w-5 h-5" />
        </button>
      )}

      <ProfileCarousel
        profiles={profiles}
        profile={profile}
        slideState={slideState}
        isFullscreen={isFullscreen}
        modalState={modalState}
        onNavigate={navigateProfile}
        onSelectProfile={selectProfileAnimated}
        frameProps={{
          tab,
          setTab,
          zoom,
          isFullscreen,
          setModalState,
          closeModal,
          updateProfile,
          toast,
          onOpenPost: handleOpenPost,
          onReorderPosts: handleReorderPosts,
        }}
      />

      <Toast message={toastMsg} />
    </div>
  );
}

export default App;
