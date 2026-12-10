import { useEffect, useRef } from 'react';

/**
 * Inline editable text field using contentEditable="plaintext-only" when editing is enabled.
 * Keeps DOM text unmanaged by React children while focused so the caret position is preserved.
 */
export function EditableField({
  value,
  editable,
  multiline = false,
  className = '',
  as: Tag = 'span',
  onChange,
  onBlur,
  fieldKey,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || document.activeElement === el) return;
    if (el.innerText !== value) {
      el.innerText = value;
    }
  }, [value, editable]);

  return (
    <Tag
      ref={ref}
      data-k={fieldKey}
      contentEditable={editable ? 'plaintext-only' : false}
      suppressContentEditableWarning
      className={`outline-none min-w-[20px] inline-block ${multiline ? 'whitespace-pre-wrap break-words' : ''} ${className}`}
      onInput={(e) => {
        const text = e.currentTarget.innerText;
        onChange(text === '\n' ? '' : text);
      }}
      onBlur={onBlur}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && !multiline) {
          e.preventDefault();
          e.currentTarget.blur();
        }
      }}
    />
  );
}
