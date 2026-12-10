import { useEffect, useRef, useState } from 'react';
import { Camera } from 'lucide-react';
import { crop } from '../media/canvas.js';
import { uid } from '../utils/format.js';
import { Modal } from './Modal.jsx';

/**
 * Modal for creating or editing a story highlight with a unified visual gallery
 * and ordered tap-to-select cover (#1) + story items.
 */
export function HighlightModal({ highlight, onClose, onSave, toast }) {
  const [title, setTitle] = useState(highlight?.title || '');
  const [initialGallery] = useState(() =>
    highlight?.items?.length
      ? highlight.items.map((src) => ({ id: uid(), src, file: null }))
      : []
  );
  const [gallery, setGallery] = useState(initialGallery);
  const [selectedIds, setSelectedIds] = useState(() => initialGallery.map((g) => g.id));
  const [busy, setBusy] = useState(false);
  const fileRef = useRef(null);
  const objectUrlsRef = useRef([]);

  useEffect(() => {
    const urls = objectUrlsRef.current;
    return () => {
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const handleFiles = (e) => {
    const files = [...(e.target.files || [])];
    e.target.value = '';
    if (!files.length) return;

    const added = files.map((f) => {
      const src = URL.createObjectURL(f);
      objectUrlsRef.current.push(src);
      return { id: uid(), src, file: f };
    });
    setGallery((prev) => [...prev, ...added]);
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const removeFromGallery = (id) => {
    setGallery((prev) => prev.filter((item) => item.id !== id));
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const selectAllInOrder = () => {
    setSelectedIds(gallery.map((g) => g.id));
  };

  const selectedItems = selectedIds
    .map((id) => gallery.find((g) => g.id === id))
    .filter(Boolean);
  const coverPreview = selectedItems[0]?.src || null;
  const displayTitle = title.trim() || 'Destacada';

  const handleSave = async () => {
    if (!selectedItems.length) return;

    setBusy(true);
    try {
      const items = await Promise.all(
        selectedItems.map((item) => (item.file ? crop(item.file) : Promise.resolve(item.src)))
      );
      const first = selectedItems[0];
      const cover = first.file ? await crop(first.file, 1) : first.src;

      const saved = {
        id: highlight?.id || uid(),
        title: displayTitle,
        cover,
        items,
      };
      onSave(saved, Boolean(highlight));
      onClose();
    } catch {
      setBusy(false);
      toast('No se pudo leer una de las imágenes');
    }
  };

  return (
    <Modal title={highlight ? 'Editar destacada' : 'Nueva destacada'} onClose={onClose}>
      {/* Live circular preview */}
      <div className="flex flex-col items-center gap-1.5 py-1">
        <div
          className="w-[82px] h-[82px] rounded-full p-[3px] flex items-center justify-center"
          style={{
            background: coverPreview
              ? 'linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)'
              : 'var(--line)',
          }}
        >
          <div
            className="w-full h-full rounded-full overflow-hidden grid place-items-center border-[3px]"
            style={{ background: 'var(--bg)', borderColor: 'var(--bg)' }}
          >
            {coverPreview ? (
              <img src={coverPreview} alt={displayTitle} className="w-full h-full object-cover" />
            ) : (
              <Camera className="w-6 h-6 opacity-60" />
            )}
          </div>
        </div>
        <span className="text-[12px] font-medium max-w-[140px] truncate">{displayTitle}</span>
      </div>

      {/* Title input */}
      <input
        maxLength={15}
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border-0 rounded-[8px] p-[9px] w-full"
        style={{ background: 'var(--btn)' }}
      />

      {/* Single styled upload button */}
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleFiles}
      />
      <button
        type="button"
        onClick={() => fileRef.current?.click()}
        className="w-full rounded-[10px] py-3 px-4 font-semibold border border-dashed text-center transition-opacity hover:opacity-85"
        style={{ background: 'var(--btn)', borderColor: 'var(--line)' }}
      >
        + Seleccionar imágenes
      </button>

      {/* Thumbnail grid */}
      {gallery.length > 0 && (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2 text-[12px]">
            <span style={{ color: 'var(--mut)' }}>
              Toca las imágenes en el orden que quieres mostrarlas. La #1 será la portada.
            </span>
            <button
              type="button"
              onClick={selectAllInOrder}
              className="text-[#0095f6] font-semibold whitespace-nowrap hover:underline"
            >
              Seleccionar todas en orden
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1.5 max-h-[240px] overflow-y-auto pr-0.5">
            {gallery.map((item) => {
              const order = selectedIds.indexOf(item.id);
              const isSelected = order !== -1;

              return (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => toggleSelect(item.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleSelect(item.id);
                    }
                  }}
                  className={`relative aspect-[3/4] rounded-[8px] overflow-hidden cursor-pointer select-none ${
                    isSelected ? 'ring-2 ring-[#0095f6]' : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  <img src={item.src} alt="" className="w-full h-full object-cover block" />

                  <button
                    type="button"
                    aria-label="Quitar imagen"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromGallery(item.id);
                    }}
                    className="absolute top-1 left-1 w-5 h-5 rounded-full bg-[#000b] text-white text-[12px] grid place-items-center"
                  >
                    ×
                  </button>

                  {isSelected && (
                    <span className="absolute top-1 right-1 min-w-[20px] h-5 px-1.5 rounded-full bg-[#0095f6] text-white text-[11px] font-bold grid place-items-center">
                      {order + 1}
                    </span>
                  )}

                  {order === 0 && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#000c] text-white text-[10px] font-semibold">
                      Portada
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Save button */}
      <button
        type="button"
        disabled={busy || selectedItems.length === 0}
        onClick={handleSave}
        className={`rounded-[8px] px-3 py-[9px] font-semibold transition-opacity ${
          selectedItems.length === 0 || busy ? 'opacity-50 cursor-not-allowed' : ''
        }`}
        style={{
          background: selectedItems.length > 0 ? '#0095f6' : 'var(--btn)',
          color: selectedItems.length > 0 ? '#fff' : 'inherit',
        }}
      >
        Guardar destacada
      </button>
    </Modal>
  );
}
