/**
 * Shared modal backdrop, container box, and header with close button.
 */
export function Modal({ title, onClose, children }) {
  return (
    <div className="ov absolute inset-0 bg-[#000a] grid place-items-center z-[5] p-3">
      <div
        className="box rounded-[14px] w-[min(420px,100%)] max-h-full overflow-auto p-[14px] flex flex-col gap-[10px]"
        style={{ background: 'var(--bg)' }}
      >
        <div className="flex gap-2 items-center justify-between">
          <b>{title}</b>
          <button type="button" aria-label="Cerrar" onClick={onClose}>
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
