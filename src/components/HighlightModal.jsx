import { useRef, useState } from 'react';
import { crop, cropAll } from '../media/canvas.js';
import { uid } from '../utils/format.js';
import { Modal } from './Modal.jsx';

/**
 * Modal for creating or editing a story highlight.
 */
export function HighlightModal({ highlight, onClose, onSave, toast }) {
  const [title, setTitle] = useState(highlight?.title || '');
  const [busy, setBusy] = useState(false);
  const coverRef = useRef(null);
  const itemsRef = useRef(null);

  const handleSave = async () => {
    const coverFile = coverRef.current?.files?.[0];
    const storyFiles = itemsRef.current?.files || [];

    if (!highlight && !coverFile && !storyFiles.length) {
      toast('Añade una portada o una historia');
      return;
    }

    setBusy(true);
    try {
      const items = await cropAll(storyFiles);
      const cover = coverFile ? await crop(coverFile, 1) : null;

      if (!highlight) {
        const fallbackCover = cover || (await crop(storyFiles[0], 1));
        const created = {
          id: uid(),
          title: title.trim() || 'Destacada',
          cover: fallbackCover,
          items: items.length ? items : [fallbackCover],
        };
        onSave(created, false);
      } else {
        const updated = {
          ...highlight,
          title: title.trim() || 'Destacada',
          cover: cover || highlight.cover,
          items: [...highlight.items, ...items],
        };
        if (!updated.items.length) updated.items = [updated.cover];
        onSave(updated, true);
      }
      onClose();
    } catch {
      setBusy(false);
      toast('No se pudo leer una de las imágenes');
    }
  };

  return (
    <Modal title={highlight ? 'Editar destacada' : 'Nueva destacada'} onClose={onClose}>
      <input
        maxLength={15}
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border-0 rounded-[8px] p-[9px] w-full"
        style={{ background: 'var(--btn)' }}
      />

      <label className="flex flex-col gap-1">
        Portada
        <input ref={coverRef} type="file" accept="image/*" />
      </label>

      <label className="flex flex-col gap-1">
        {highlight ? 'Añadir historias' : 'Historias'}
        <input ref={itemsRef} type="file" accept="image/*" multiple />
      </label>

      <button
        type="button"
        disabled={busy}
        onClick={handleSave}
        className="rounded-[8px] px-3 py-[7px] font-semibold"
        style={{ background: 'var(--btn)' }}
      >
        Guardar destacada
      </button>
    </Modal>
  );
}
