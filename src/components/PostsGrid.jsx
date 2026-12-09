import { useEffect, useRef } from 'react';
import { Contact, Grid3x3 } from 'lucide-react';
import { ConfirmButton } from './ConfirmButton.jsx';

/**
 * Profile tabs (Posts / Tagged) and 3-column post grid with mouse & touch drag-to-reorder.
 */
export function PostsGrid({
  posts,
  tab,
  onTabChange,
  gridMode,
  editable,
  isPc,
  onOpenPost,
  onDeletePost,
  onReorder,
}) {
  const dragRef = useRef(null);

  useEffect(() => {
    const clearDragClasses = () => {
      const d = dragRef.current;
      if (!d) return;
      clearTimeout(d.timer);
      d.cell.classList.remove('drag');
      d.over?.classList.remove('over');
      dragRef.current = null;
    };

    const onPointerMove = (e) => {
      const d = dragRef.current;
      if (!d) return;
      if (!d.on) {
        if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 8) return;
        if (d.touch) {
          clearDragClasses();
          return;
        }
        d.on = true;
        d.cell.classList.add('drag');
      }
      d.over?.classList.remove('over');
      d.over = document.elementFromPoint(e.clientX, e.clientY)?.closest('.cell') || null;
      d.over?.classList.add('over');
    };

    const onPointerUp = () => {
      const d = dragRef.current;
      if (!d) return;
      const { cell, on, over } = d;
      clearDragClasses();
      if (!on) {
        onOpenPost(cell.dataset.id);
        return;
      }
      if (over && over !== cell && over.dataset.id) {
        onReorder(cell.dataset.id, over.dataset.id);
      }
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', clearDragClasses);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', clearDragClasses);
      clearDragClasses();
    };
  }, [onOpenPost, onReorder]);

  return (
    <>
      <div className="flex border-t" style={{ borderColor: 'var(--line)' }}>
        <button
          type="button"
          aria-label="Publicaciones"
          onClick={() => onTabChange(0)}
          className={`flex-1 p-[10px] border-b flex justify-center ${tab === 0 ? '' : 'border-transparent'}`}
          style={{
            color: tab === 0 ? 'var(--fg)' : 'var(--mut)',
            borderColor: tab === 0 ? 'var(--fg)' : 'transparent',
          }}
        >
          <Grid3x3 className="w-6 h-6" />
        </button>
        <button
          type="button"
          aria-label="Etiquetadas"
          onClick={() => onTabChange(1)}
          className={`flex-1 p-[10px] border-b flex justify-center ${tab === 1 ? '' : 'border-transparent'}`}
          style={{
            color: tab === 1 ? 'var(--fg)' : 'var(--mut)',
            borderColor: tab === 1 ? 'var(--fg)' : 'transparent',
          }}
        >
          <Contact className="w-6 h-6" />
        </button>
      </div>

      {tab === 1 ? (
        <div className="text-center px-5 py-[50px]" style={{ color: 'var(--mut)' }}>
          Aún no hay fotos en las que te hayan etiquetado.
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center px-5 py-[50px]" style={{ color: 'var(--mut)' }}>
          {editable ? 'Sube tu primera publicación con el botón +.' : 'Aún no hay publicaciones.'}
        </div>
      ) : (
        <div
          className={`grid grid-cols-3 ${isPc ? 'gap-[5px]' : 'gap-[1px]'}`}
          onTouchMove={(e) => {
            if (dragRef.current?.on) e.preventDefault();
          }}
        >
          {posts.map((p) => (
            <div
              key={p.id}
              data-id={p.id}
              onPointerDown={(e) => {
                if (!editable || e.button || e.target.closest('button')) return;
                const cell = e.currentTarget;
                const d = {
                  cell,
                  x: e.clientX,
                  y: e.clientY,
                  touch: e.pointerType === 'touch',
                  on: false,
                  over: null,
                  timer: null,
                };
                if (d.touch) {
                  d.timer = setTimeout(() => {
                    d.on = true;
                    cell.classList.add('drag');
                  }, 350);
                }
                dragRef.current = d;
              }}
              onClick={() => {
                if (!editable) onOpenPost(p.id);
              }}
              className={`cell relative cursor-pointer select-none ${gridMode === '11' ? 'aspect-square' : 'aspect-[3/4]'}`}
            >
              <img
                src={p.imgs[0]}
                alt={p.caption}
                className="w-full h-full object-cover block pointer-events-none"
              />
              {p.imgs.length > 1 && (
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="currentColor"
                  aria-label="Carrusel"
                  className="absolute top-[7px] right-[7px] text-white"
                >
                  <path d="M8 3h10a3 3 0 0 1 3 3v10h-2V6a1 1 0 0 0-1-1H8z" />
                  <rect x="3" y="7" width="14" height="14" rx="3" />
                </svg>
              )}
              {editable && (
                <ConfirmButton
                  ariaLabel="Eliminar publicación"
                  confirmLabel="¿Borrar?"
                  stopPropagation
                  onConfirm={() => onDeletePost(p.id)}
                  className="absolute top-[6px] left-[6px] bg-[#000c] text-white rounded-[12px] min-w-[22px] h-[22px] px-[6px] text-[12px] z-[1]"
                >
                  ✕
                </ConfirmButton>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
