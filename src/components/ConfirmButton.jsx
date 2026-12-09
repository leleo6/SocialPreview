import { useEffect, useState } from 'react';

/**
 * Two-step confirmation button to prevent accidental destructive actions.
 */
export function ConfirmButton({
  children,
  confirmLabel = 'Confirmar',
  onConfirm,
  className = '',
  confirmClassName = '',
  style,
  ariaLabel,
  stopPropagation = false,
}) {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!armed) return;
    const timer = setTimeout(() => setArmed(false), 3000);
    return () => clearTimeout(timer);
  }, [armed]);

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      style={style}
      className={`${className} ${armed ? confirmClassName : ''}`.trim()}
      onClick={(e) => {
        if (stopPropagation) e.stopPropagation();
        if (!armed) {
          setArmed(true);
          return;
        }
        setArmed(false);
        onConfirm();
      }}
    >
      {armed ? confirmLabel : children}
    </button>
  );
}
