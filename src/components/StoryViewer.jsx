import { useEffect, useState } from 'react';
import { ConfirmButton } from './ConfirmButton.jsx';

/**
 * Full-overlay 9:16 story viewer with 5-second auto-advance and tap zones.
 */
export function StoryViewer({ highlight, initialIndex = 0, editable, onClose, onEdit, onDelete }) {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    setIndex(initialIndex);
  }, [highlight?.id, initialIndex]);

  useEffect(() => {
    if (!highlight) return;
    const timer = setTimeout(() => {
      if (index + 1 >= highlight.items.length) {
        onClose();
      } else {
        setIndex((i) => i + 1);
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, [highlight, index, onClose]);

  if (!highlight || index >= highlight.items.length) return null;

  const go = (next) => {
    if (next >= highlight.items.length) {
      onClose();
      return;
    }
    setIndex(Math.max(0, next));
  };

  return (
    <div
      className="story absolute inset-0 bg-black text-white z-[6] flex justify-center items-center"
      style={{ containerType: 'size' }}
    >
      <div className="relative aspect-[9/16]" style={{ width: 'min(100cqw, 56.25cqh)' }}>
        <img src={highlight.items[index]} alt="" className="w-full h-full object-cover" />

        <button
          type="button"
          aria-label="Anterior"
          onClick={() => go(index - 1)}
          className="absolute top-[60px] bottom-0 left-0 w-[40%] text-white"
        >
          ‹
        </button>

        <button
          type="button"
          aria-label="Siguiente"
          onClick={() => go(index + 1)}
          className="absolute top-[60px] bottom-0 right-0 w-[40%] text-white"
        >
          ›
        </button>

        <div className="bars absolute top-[10px] left-[10px] right-[10px] flex gap-1">
          {highlight.items.map((_, i) => (
            <i
              key={`${highlight.id}-${i}-${index === i ? 'now' : 'idle'}`}
              className={`flex-1 h-[2px] ${i < index ? 'bg-white' : i === index ? 'now' : 'bg-[#fff5]'}`}
            />
          ))}
        </div>

        <div
          className="absolute top-[22px] left-3 right-3 z-[2] flex gap-2 items-center justify-between"
          style={{ textShadow: '0 0 4px #000' }}
        >
          <b>{highlight.title}</b>
          <span className="flex items-center gap-3">
            {editable && (
              <>
                <button type="button" onClick={() => onEdit(highlight)}>
                  Editar
                </button>
                <ConfirmButton
                  confirmLabel="Confirmar"
                  onConfirm={() => {
                    onDelete(highlight.id);
                    onClose();
                  }}
                >
                  Eliminar
                </ConfirmButton>
              </>
            )}
            <button type="button" aria-label="Cerrar" onClick={onClose}>
              ✕
            </button>
          </span>
        </div>
      </div>
    </div>
  );
}
