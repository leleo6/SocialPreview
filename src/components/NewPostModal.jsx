import { useEffect, useState } from 'react';
import { cropAll } from '../media/canvas.js';
import { uid } from '../utils/format.js';
import { Modal } from './Modal.jsx';

/**
 * Modal for creating a new post or carousel with aspect ratio and fit controls.
 */
export function NewPostModal({ onClose, onPublish, toast }) {
  const [sel, setSel] = useState([]);
  const [ratio, setRatio] = useState(0.8);
  const [fit, setFit] = useState('cover');
  const [carousel, setCarousel] = useState(true);
  const [caption, setCaption] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    return () => {
      sel.forEach((item) => URL.revokeObjectURL(item.u));
    };
  }, [sel]);

  const handleFiles = (e) => {
    const files = [...(e.target.files || [])].map((f) => ({ f, u: URL.createObjectURL(f) }));
    e.target.value = '';
    if (files.length) setSel((prev) => [...prev, ...files]);
  };

  const moveThumb = (index, delta) => {
    const target = index + delta;
    if (target < 0 || target >= sel.length) return;
    setSel((prev) => {
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const dropThumb = (index) => {
    setSel((prev) => prev.filter((_, i) => i !== index));
  };

  const handlePublish = async () => {
    if (!sel.length) {
      toast('Elige al menos una foto');
      return;
    }
    setBusy(true);
    try {
      const imgs = await cropAll(
        sel.map((s) => s.f),
        ratio,
        fit === 'contain'
      );
      const groups = carousel ? [imgs] : imgs.map((img) => [img]);
      const newPosts = groups.map((g) => ({
        id: uid(),
        imgs: g,
        ratio,
        fit,
        caption,
        likes: 0,
        liked: false,
        comments: [],
      }));
      onPublish(newPosts);
      onClose();
    } catch {
      setBusy(false);
      toast('No se pudo leer una de las imágenes');
    }
  };

  const optCls = (active) =>
    `flex-1 rounded-[8px] px-3 py-[7px] font-semibold ${active ? 'bg-[#0095f6] text-white' : ''}`;

  return (
    <Modal title="Nueva publicación" onClose={onClose}>
      <input type="file" accept="image/*" multiple onChange={handleFiles} />

      {sel.length > 0 && (
        <div className="flex gap-2 overflow-x-auto flex-none">
          {sel.map((s, i) => (
            <div key={s.u} className="w-[130px] flex-none text-center">
              <img
                src={s.u}
                alt={`Foto ${i + 1}`}
                className="w-full bg-black rounded-[6px]"
                style={{ aspectRatio: ratio, objectFit: fit }}
              />
              <button type="button" aria-label="Mover antes" className="px-2 py-1" onClick={() => moveThumb(i, -1)}>
                ‹
              </button>
              <button type="button" aria-label="Quitar" className="px-2 py-1" onClick={() => dropThumb(i)}>
                ✕
              </button>
              <button type="button" aria-label="Mover después" className="px-2 py-1" onClick={() => moveThumb(i, 1)}>
                ›
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-[6px]">
        {[
          { label: 'Vertical 4:5', val: 0.8 },
          { label: 'Cuadrado 1:1', val: 1 },
          { label: 'Horizontal 1.91:1', val: 1.91 },
        ].map((o) => (
          <button
            key={o.val}
            type="button"
            className={optCls(ratio === o.val)}
            style={ratio === o.val ? undefined : { background: 'var(--btn)' }}
            onClick={() => setRatio(o.val)}
          >
            {o.label}
          </button>
        ))}
      </div>

      <div className="flex gap-[6px]">
        {[
          { label: 'Rellenar (recorta)', val: 'cover' },
          { label: 'Ajustar (foto entera)', val: 'contain' },
        ].map((o) => (
          <button
            key={o.val}
            type="button"
            className={optCls(fit === o.val)}
            style={fit === o.val ? undefined : { background: 'var(--btn)' }}
            onClick={() => setFit(o.val)}
          >
            {o.label}
          </button>
        ))}
      </div>

      <label className="flex items-center gap-2">
        <input type="checkbox" checked={carousel} onChange={(e) => setCarousel(e.target.checked)} />
        Unir varias fotos en un carrusel
      </label>

      <textarea
        rows={3}
        placeholder="Pie de foto"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        className="border-0 rounded-[8px] p-[9px] w-full"
        style={{ background: 'var(--btn)' }}
      />

      <button
        type="button"
        disabled={busy}
        onClick={handlePublish}
        className="rounded-[8px] px-3 py-[7px] font-semibold"
        style={{ background: 'var(--btn)' }}
      >
        Publicar
      </button>
    </Modal>
  );
}
