import { Plus } from 'lucide-react';
import { ConfirmButton } from './ConfirmButton.jsx';

/**
 * Horizontal story highlights bar with create, view, and two-step delete actions.
 */
export function HighlightsBar({ highlights, editable, isPc, onNew, onOpenStory, onDelete }) {
  return (
    <div className="flex gap-[14px] overflow-x-auto px-4 pt-2 pb-[14px] no-scrollbar">
      {editable && (
        <button
          type="button"
          onClick={onNew}
          className={`${isPc ? 'w-[90px]' : 'w-[72px]'} flex-none text-center text-[12px] overflow-hidden whitespace-nowrap text-ellipsis`}
        >
          <div
            className="w-full aspect-square rounded-full border-2 grid place-items-center mb-1 overflow-hidden"
            style={{ borderColor: 'var(--line)' }}
          >
            <Plus className="w-6 h-6" />
          </div>
          Nuevo
        </button>
      )}

      {highlights.map((h) => (
        <div key={h.id} className="relative flex-none">
          <button
            type="button"
            onClick={() => onOpenStory(h.id)}
            className={`${isPc ? 'w-[90px]' : 'w-[72px]'} flex-none text-center text-[12px] overflow-hidden whitespace-nowrap text-ellipsis`}
          >
            <div
              className="w-full aspect-square rounded-full border-2 grid place-items-center mb-1 overflow-hidden"
              style={{ borderColor: 'var(--line)' }}
            >
              <img
                src={h.cover}
                alt=""
                className="w-full h-full rounded-full object-cover border-[3px] block"
                style={{ borderColor: 'var(--bg)' }}
              />
            </div>
            {h.title}
          </button>

          {editable && (
            <ConfirmButton
              ariaLabel="Eliminar destacada"
              confirmLabel="Confirmar"
              onConfirm={() => onDelete(h.id)}
              className="absolute top-0 right-0 bg-[#000c] text-white rounded-[12px] min-w-[22px] h-[22px] px-[6px] text-[12px] z-[1]"
            >
              ✕
            </ConfirmButton>
          )}
        </div>
      ))}
    </div>
  );
}
