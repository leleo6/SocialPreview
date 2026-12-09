import { useRef, useState } from 'react';
import { Heart } from 'lucide-react';
import { ConfirmButton } from './ConfirmButton.jsx';
import { Modal } from './Modal.jsx';

/**
 * Post detail modal with carousel navigation, likes, editable caption, comments, and delete.
 */
export function PostModal({
  post,
  username,
  editable,
  onClose,
  onToggleLike,
  onUpdateCaption,
  onAddComment,
  onDelete,
}) {
  const [cur, setCur] = useState(0);
  const [commentText, setCommentText] = useState('');
  const swipeStartX = useRef(null);

  if (!post) return null;
  const many = post.imgs.length > 1;

  const go = (next) => {
    setCur(Math.max(0, Math.min(post.imgs.length - 1, next)));
  };

  const handleComment = () => {
    const trimmed = commentText.trim();
    if (!trimmed) return;
    onAddComment(post.id, trimmed);
    setCommentText('');
  };

  return (
    <Modal title={username} onClose={onClose}>
      <div
        className="relative overflow-hidden flex-none touch-pan-y select-none"
        onPointerDown={(e) => {
          if (!e.target.closest('button')) {
            swipeStartX.current = e.clientX;
          }
        }}
        onPointerUp={(e) => {
          if (swipeStartX.current !== null && Math.abs(e.clientX - swipeStartX.current) > 40) {
            go(cur + (e.clientX < swipeStartX.current ? 1 : -1));
          }
          swipeStartX.current = null;
        }}
        onPointerCancel={() => {
          swipeStartX.current = null;
        }}
      >
        <div
          className="flex items-start transition-transform duration-250"
          style={{ transform: `translateX(-${cur * 100}%)` }}
        >
          {post.imgs.map((src, i) => (
            <img
              key={i}
              src={src}
              alt=""
              className="w-full flex-none pointer-events-none"
              style={post.ratio ? { aspectRatio: post.ratio, objectFit: 'cover' } : undefined}
            />
          ))}
        </div>

        {many && (
          <>
            <span className="absolute top-2 right-2 bg-[#000a] text-white rounded-[12px] px-[9px] py-[2px] text-[12px]">
              {cur + 1}/{post.imgs.length}
            </span>
            {cur > 0 && (
              <button
                type="button"
                aria-label="Anterior"
                onClick={() => go(cur - 1)}
                className="absolute top-[45%] left-2 bg-[#000a] text-white rounded-full w-[30px] h-[30px]"
              >
                ‹
              </button>
            )}
            {cur < post.imgs.length - 1 && (
              <button
                type="button"
                aria-label="Siguiente"
                onClick={() => go(cur + 1)}
                className="absolute top-[45%] right-2 bg-[#000a] text-white rounded-full w-[30px] h-[30px]"
              >
                ›
              </button>
            )}
          </>
        )}
      </div>

      {many && (
        <div className="flex gap-1 justify-center">
          {post.imgs.map((_, i) => (
            <i
              key={i}
              className="w-[6px] h-[6px] rounded-full"
              style={{ background: i === cur ? '#0095f6' : 'var(--line)' }}
            />
          ))}
        </div>
      )}

      <div className="flex gap-2 items-center justify-between">
        <button
          type="button"
          aria-label="Me gusta"
          onClick={() => onToggleLike(post.id)}
          style={{ color: post.liked ? '#ff3040' : 'inherit' }}
        >
          <Heart className="w-6 h-6" fill={post.liked ? '#ff3040' : 'none'} />
        </button>
        <b>{post.likes + (post.liked ? 1 : 0)} Me gusta</b>
      </div>

      {!editable ? (
        <div>
          <b>{username}</b> {post.caption}
        </div>
      ) : (
        <textarea
          rows={2}
          aria-label="Descripción"
          value={post.caption}
          onChange={(e) => onUpdateCaption(post.id, e.target.value)}
          className="border-0 rounded-[8px] p-[9px] w-full"
          style={{ background: 'var(--btn)' }}
        />
      )}

      {post.comments.map((c, i) => (
        <div key={i}>
          <b>invitado</b> {c}
        </div>
      ))}

      <div className="flex gap-2 items-center justify-between">
        <input
          placeholder="Añade un comentario"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleComment();
            }
          }}
          className="border-0 rounded-[8px] p-[9px] w-full"
          style={{ background: 'var(--btn)' }}
        />
        <button
          type="button"
          onClick={handleComment}
          className="rounded-[8px] px-3 py-[7px] font-semibold"
          style={{ background: 'var(--btn)' }}
        >
          Publicar
        </button>
      </div>

      {editable && (
        <ConfirmButton
          confirmLabel="Pulsa otra vez para eliminar"
          style={{ color: '#ed4956' }}
          onConfirm={() => {
            onDelete(post.id);
            onClose();
          }}
        >
          Eliminar publicación
        </ConfirmButton>
      )}
    </Modal>
  );
}
