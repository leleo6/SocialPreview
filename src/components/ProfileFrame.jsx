import { BottomNav } from './BottomNav.jsx';
import { HighlightModal } from './HighlightModal.jsx';
import { HighlightsBar } from './HighlightsBar.jsx';
import { NewPostModal } from './NewPostModal.jsx';
import { PostModal } from './PostModal.jsx';
import { PostsGrid } from './PostsGrid.jsx';
import { ProfileHeader } from './ProfileHeader.jsx';
import { StoryViewer } from './StoryViewer.jsx';

/**
 * Renders a single profile device frame (mobile or PC) with its active modals/stories.
 */
export function ProfileFrame({
  profile,
  tab,
  setTab,
  zoom,
  isFullscreen,
  modalState,
  setModalState,
  closeModal,
  updateProfile,
  toast,
  onOpenPost,
  onReorderPosts,
  readOnly = false,
}) {
  const ed = !readOnly && !profile.visit;
  const pc = profile.mode === 'pc';
  const activePost =
    !readOnly && modalState?.type === 'post'
      ? profile.posts.find((p) => p.id === modalState.id)
      : null;
  const activeHighlight =
    !readOnly && modalState?.type === 'story'
      ? profile.hl.find((h) => h.id === modalState.id)
      : null;

  return (
    <div
      id={readOnly ? undefined : 'app'}
      className={`relative mx-auto overflow-hidden flex ${isFullscreen ? 'mb-0' : 'mb-3'} ${
        pc
          ? 'w-[1155px] h-[820px] border rounded-[12px] flex-row'
          : `w-[min(390px,100%)] ${
              isFullscreen ? 'h-[min(844px,calc(100vh-16px))]' : 'h-[min(844px,calc(100vh-80px))]'
            } min-h-[560px] border-[8px] border-[#1c1c1e] rounded-[44px] flex-col`
      }`}
      style={{
        zoom,
        borderColor: pc ? 'var(--line)' : '#1c1c1e',
        background: 'var(--bg)',
        color: 'var(--fg)',
      }}
    >
      <div id={readOnly ? undefined : 'scroll'} className="flex-1 overflow-y-auto no-scrollbar">
        <main className={pc ? 'max-w-[935px] mx-auto px-5 py-[30px]' : ''}>
          <ProfileHeader profile={profile} updateProfile={updateProfile} toast={toast} />

          <HighlightsBar
            highlights={profile.hl}
            editable={ed}
            isPc={pc}
            onNew={() => setModalState({ type: 'hlForm', highlight: null })}
            onOpenStory={(id) => setModalState({ type: 'story', id })}
            onDelete={(id) =>
              updateProfile((p) => ({ ...p, hl: p.hl.filter((h) => h.id !== id) }))
            }
          />

          <PostsGrid
            posts={profile.posts}
            tab={tab}
            onTabChange={setTab}
            gridMode={profile.grid}
            editable={ed}
            isPc={pc}
            onOpenPost={onOpenPost}
            onDeletePost={(id) =>
              updateProfile((p) => ({ ...p, posts: p.posts.filter((item) => item.id !== id) }))
            }
            onReorder={onReorderPosts}
          />
        </main>
      </div>

      <BottomNav
        avatar={profile.avatar}
        editable={ed}
        isPc={pc}
        onNewPost={() => setModalState({ type: 'newPost' })}
      />

      {!readOnly && modalState?.type === 'newPost' && (
        <NewPostModal
          onClose={closeModal}
          toast={toast}
          onPublish={(newPosts) => {
            updateProfile((p) => ({ ...p, posts: [...newPosts, ...p.posts] }));
            setTab(0);
          }}
        />
      )}

      {!readOnly && modalState?.type === 'post' && activePost && (
        <PostModal
          post={activePost}
          username={profile.user}
          editable={ed}
          onClose={closeModal}
          onToggleLike={(id) =>
            updateProfile((p) => ({
              ...p,
              posts: p.posts.map((item) => (item.id === id ? { ...item, liked: !item.liked } : item)),
            }))
          }
          onUpdateCaption={(id, caption) =>
            updateProfile((p) => ({
              ...p,
              posts: p.posts.map((item) => (item.id === id ? { ...item, caption } : item)),
            }))
          }
          onAddComment={(id, text) =>
            updateProfile((p) => ({
              ...p,
              posts: p.posts.map((item) =>
                item.id === id ? { ...item, comments: [...item.comments, text] } : item
              ),
            }))
          }
          onDelete={(id) =>
            updateProfile((p) => ({ ...p, posts: p.posts.filter((item) => item.id !== id) }))
          }
        />
      )}

      {!readOnly && modalState?.type === 'hlForm' && (
        <HighlightModal
          highlight={modalState.highlight}
          onClose={closeModal}
          toast={toast}
          onSave={(saved, isEdit) =>
            updateProfile((p) => ({
              ...p,
              hl: isEdit
                ? p.hl.map((item) => (item.id === saved.id ? saved : item))
                : [...p.hl, saved],
            }))
          }
        />
      )}

      {!readOnly && modalState?.type === 'story' && activeHighlight && (
        <StoryViewer
          highlight={activeHighlight}
          editable={ed}
          onClose={closeModal}
          onEdit={(hl) => setModalState({ type: 'hlForm', highlight: hl })}
          onDelete={(id) =>
            updateProfile((p) => ({ ...p, hl: p.hl.filter((item) => item.id !== id) }))
          }
        />
      )}
    </div>
  );
}
