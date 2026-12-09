import { useCallback, useEffect, useRef, useState } from 'react';
import { getProfile, openDb, putProfile } from '../state/db.js';
import { createProfile, normalizeStoreData } from '../state/defaults.js';
import { circularIndex, uid } from '../utils/format.js';

/**
 * Central multi-profile state hook with debounced IndexedDB persistence and toast notifications.
 */
export function useProfileStore() {
  const [store, setStore] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const dbRef = useRef(null);
  const canSaveRef = useRef(true);
  const saveTimerRef = useRef(null);
  const toastTimerRef = useRef(null);

  const toast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2500);
  }, []);

  const persist = useCallback(
    (nextStore) => {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = setTimeout(async () => {
        if (!dbRef.current || !canSaveRef.current) return;
        try {
          await putProfile(dbRef.current, nextStore);
        } catch {
          toast('No se pudo guardar: revisa el espacio del navegador');
        }
      }, 250);
    },
    [toast]
  );

  useEffect(() => {
    let active = true;
    (async () => {
      let loaded;
      try {
        dbRef.current = await openDb();
        loaded = await getProfile(dbRef.current);
      } catch {
        canSaveRef.current = false;
        if (active) toast('Este navegador no permite guardar los cambios');
      }
      if (!active) return;
      const initial = normalizeStoreData(loaded);
      setStore(initial);
      persist(initial);
    })();
    return () => {
      active = false;
      clearTimeout(saveTimerRef.current);
      clearTimeout(toastTimerRef.current);
    };
  }, [persist, toast]);

  const mutateStore = useCallback(
    (updater) => {
      setStore((prev) => {
        if (!prev) return prev;
        const next = updater(prev);
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const updateProfile = useCallback(
    (updater) => {
      mutateStore((prev) => ({
        ...prev,
        profiles: prev.profiles.map((p) => {
          if (p.id !== prev.activeId) return p;
          return typeof updater === 'function' ? updater(p) : { ...p, ...updater };
        }),
      }));
    },
    [mutateStore]
  );

  const setActiveProfile = useCallback(
    (id) => {
      mutateStore((prev) => {
        if (!prev.profiles.some((p) => p.id === id)) return prev;
        return { ...prev, activeId: id };
      });
    },
    [mutateStore]
  );

  const stepProfile = useCallback(
    (delta) => {
      mutateStore((prev) => {
        if (prev.profiles.length <= 1) return prev;
        const idx = prev.profiles.findIndex((p) => p.id === prev.activeId);
        const nextIdx = circularIndex(idx === -1 ? 0 : idx, delta, prev.profiles.length);
        return { ...prev, activeId: prev.profiles[nextIdx].id };
      });
    },
    [mutateStore]
  );

  const createNewProfile = useCallback(() => {
    mutateStore((prev) => {
      const n = prev.profiles.length + 1;
      const created = createProfile({
        seed: n,
        user: `perfil.${n}`,
        name: `Perfil ${n}`,
      });
      return {
        ...prev,
        activeId: created.id,
        profiles: [...prev.profiles, created],
      };
    });
    toast('Nuevo perfil creado');
  }, [mutateStore, toast]);

  const duplicateActiveProfile = useCallback(() => {
    mutateStore((prev) => {
      const idx = prev.profiles.findIndex((p) => p.id === prev.activeId);
      const source = prev.profiles[idx === -1 ? 0 : idx];
      const clone = {
        ...source,
        id: uid(),
        user: `${source.user}.copia`,
        posts: source.posts.map((post) => ({
          ...post,
          id: uid(),
          imgs: [...post.imgs],
          comments: [...post.comments],
        })),
        hl: source.hl.map((h) => ({
          ...h,
          id: uid(),
          items: [...h.items],
        })),
      };
      const profiles = [...prev.profiles];
      profiles.splice(idx + 1, 0, clone);
      return {
        ...prev,
        activeId: clone.id,
        profiles,
      };
    });
    toast('Perfil duplicado');
  }, [mutateStore, toast]);

  const deleteProfile = useCallback(
    (id) => {
      let blocked = false;
      mutateStore((prev) => {
        if (prev.profiles.length <= 1) {
          blocked = true;
          return prev;
        }
        const idx = prev.profiles.findIndex((p) => p.id === id);
        if (idx === -1) return prev;
        const profiles = prev.profiles.filter((p) => p.id !== id);
        const nextActiveId =
          prev.activeId === id
            ? profiles[Math.min(idx, profiles.length - 1)].id
            : prev.activeId;
        return {
          ...prev,
          activeId: nextActiveId,
          profiles,
        };
      });
      if (blocked) {
        toast('Debe quedar al menos un perfil');
      } else {
        toast('Perfil eliminado');
      }
    },
    [mutateStore, toast]
  );

  const resetProfile = useCallback(() => {
    mutateStore((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) =>
        p.id === prev.activeId ? createProfile({ id: p.id }) : p
      ),
    }));
    toast('Perfil reiniciado');
  }, [mutateStore, toast]);

  const profiles = store?.profiles || [];
  const activeIndex = Math.max(
    0,
    profiles.findIndex((p) => p.id === store?.activeId)
  );
  const profile = profiles[activeIndex] || null;

  return {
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
  };
}
