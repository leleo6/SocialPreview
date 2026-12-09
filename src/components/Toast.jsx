/**
 * Floating status toast notification.
 */
export function Toast({ message }) {
  if (!message) return null;
  return (
    <div
      id="toast"
      role="status"
      className="fixed left-1/2 -translate-x-1/2 bg-[#262626] text-white px-4 py-[10px] rounded-[8px] z-20"
      style={{ bottom: 'calc(16px + env(safe-area-inset-bottom, 0px))' }}
    >
      {message}
    </div>
  );
}
