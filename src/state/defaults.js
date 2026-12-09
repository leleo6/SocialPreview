import { ph } from '../media/canvas.js';
import { uid } from '../utils/format.js';

/**
 * Creates a single profile with sample posts and highlights.
 * @param {object} [overrides={}]
 * @returns {object}
 */
export function createProfile(overrides = {}) {
  const seed = typeof overrides.seed === 'number' ? overrides.seed : 0;
  const { seed: _seed, ...rest } = overrides;

  return {
    id: uid(),
    v: 3,
    visit: false,
    followed: false,
    mode: 'mobile',
    dark: true,
    grid: '34',
    user: 'tu.usuario',
    name: 'Alex Rivera',
    cat: 'Creador digital',
    bio: 'Fotos de luz, mar y calma ✨\nNuevo feed en camino 🤍',
    link: 'misitio.com',
    music: '♫ Canción favorita · Artista',
    followers: '3 970',
    following: '483',
    avatar: ph(1 + seed, 400, 400),
    posts: [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({
      id: uid(),
      imgs: [ph(i + seed)],
      caption: 'Publicación de ejemplo',
      likes: 40 + i * 13,
      liked: false,
      comments: [],
    })),
    hl: ['Viajes', 'Café', 'Detalles', 'Info'].map((t, i) => ({
      id: uid(),
      title: t,
      cover: ph(i + 4 + seed, 300, 300),
      items: [ph(i + 4 + seed, 600, 1066), ph(i + 7 + seed, 600, 1066)],
    })),
    ...rest,
  };
}

/**
 * Returns a fresh multi-profile store.
 * @returns {object}
 */
export function defaults() {
  const first = createProfile();
  return {
    v: 3,
    activeId: first.id,
    profiles: [first],
  };
}

/**
 * Migrates legacy single-profile objects or normalizes an existing multi-profile store.
 * @param {object|undefined|null} loaded
 * @returns {object}
 */
export function normalizeStoreData(loaded) {
  if (!loaded) return defaults();

  if (Array.isArray(loaded.profiles) && loaded.profiles.length > 0) {
    const profiles = loaded.profiles.map((p) => ({
      ...p,
      id: p.id || uid(),
      v: 3,
      dark: p.dark ?? true,
      grid: p.grid || '34',
    }));
    const hasActive = profiles.some((p) => p.id === loaded.activeId);
    return {
      v: 3,
      activeId: hasActive ? loaded.activeId : profiles[0].id,
      profiles,
    };
  }

  const migrated = {
    ...loaded,
    id: loaded.id || uid(),
    v: 3,
    dark: loaded.dark ?? true,
    grid: loaded.grid || '34',
  };
  return {
    v: 3,
    activeId: migrated.id,
    profiles: [migrated],
  };
}
