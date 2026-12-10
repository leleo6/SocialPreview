import { useRef, useState } from 'react';
import { ChevronLeft, Ellipsis, Menu } from 'lucide-react';
import { crop } from '../media/canvas.js';
import { plus1 } from '../utils/format.js';
import { EditableField } from './EditableField.jsx';

/**
 * Profile top bar, avatar ring, stats, editable bio, and action buttons.
 */
export function ProfileHeader({ profile, updateProfile, toast }) {
  const fileRef = useRef(null);
  const [activeEmptyKey, setActiveEmptyKey] = useState(null);
  const ed = !profile.visit;
  const pc = profile.mode === 'pc';

  const handleField = (key) => (val) => updateProfile({ [key]: val });

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const avatar = await crop(file, 1);
      updateProfile({ avatar });
    } catch {
      toast('No se pudo leer esa imagen');
    }
  };

  const stats = (
    <div className={`flex justify-between mt-[6px] ${pc ? 'justify-start gap-10 my-[14px]' : ''}`}>
      <div>
        <b className={pc ? 'inline text-[16px]' : 'block text-[17px]'}>{profile.posts.length}</b> publicaciones
      </div>
      <div>
        <b className={pc ? 'inline text-[16px]' : 'block text-[17px]'}>
          {ed || !profile.followed ? (
            <EditableField
              fieldKey="followers"
              value={profile.followers}
              editable={ed}
              onChange={handleField('followers')}
            />
          ) : (
            plus1(profile.followers)
          )}
        </b>{' '}
        seguidores
      </div>
      <div>
        <b className={pc ? 'inline text-[16px]' : 'block text-[17px]'}>
          <EditableField
            fieldKey="following"
            value={profile.following}
            editable={ed}
            onChange={handleField('following')}
          />
        </b>{' '}
        seguidos
      </div>
    </div>
  );

  const hasText = (val) => Boolean(String(val || '').trim());
  const showRow = (key) => hasText(profile[key]) || (ed && activeEmptyKey === key);

  const emptyFieldChips = [
    { key: 'name', label: '+ Nombre' },
    { key: 'cat', label: '+ Categoría' },
    { key: 'bio', label: '+ Biografía' },
    { key: 'link', label: '+ Enlace' },
    { key: 'music', label: '+ Música' },
  ].filter((item) => !hasText(profile[item.key]) && activeEmptyKey !== item.key);

  const activateField = (key) => {
    setActiveEmptyKey(key);
    requestAnimationFrame(() => {
      document.querySelector(`[data-k="${key}"]`)?.focus();
    });
  };

  const handleFieldBlur = (key) => () => {
    if (!hasText(profile[key])) {
      updateProfile({ [key]: '' });
    }
    setActiveEmptyKey((prev) => (prev === key ? null : prev));
  };

  const bio = (
    <div className={`flex flex-col items-start ${pc ? 'p-0' : 'px-4 py-1'}`}>
      {showRow('name') && (
        <b>
          <EditableField
            fieldKey="name"
            value={profile.name}
            editable={ed}
            onChange={handleField('name')}
            onBlur={handleFieldBlur('name')}
          />
        </b>
      )}
      {showRow('cat') && (
        <span style={{ color: 'var(--mut)' }}>
          <EditableField
            fieldKey="cat"
            value={profile.cat}
            editable={ed}
            onChange={handleField('cat')}
            onBlur={handleFieldBlur('cat')}
          />
        </span>
      )}
      {showRow('bio') && (
        <EditableField
          fieldKey="bio"
          as="div"
          multiline
          value={profile.bio}
          editable={ed}
          onChange={handleField('bio')}
          onBlur={handleFieldBlur('bio')}
        />
      )}
      {showRow('link') && (
        <span style={{ color: 'var(--link)' }}>
          🔗{' '}
          <EditableField
            fieldKey="link"
            value={profile.link}
            editable={ed}
            onChange={handleField('link')}
            onBlur={handleFieldBlur('link')}
          />
        </span>
      )}
      {showRow('music') && (
        <EditableField
          fieldKey="music"
          value={profile.music}
          editable={ed}
          onChange={handleField('music')}
          onBlur={handleFieldBlur('music')}
        />
      )}
      {ed && emptyFieldChips.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1.5">
          {emptyFieldChips.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => activateField(item.key)}
              className="text-[11px] font-semibold px-2 py-0.5 rounded-full opacity-75 hover:opacity-100 transition-opacity"
              style={{ background: 'var(--btn)' }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  const buttons = (
    <div className={`flex gap-[6px] ${pc ? 'pt-[14px]' : 'px-4 py-[10px]'}`}>
      {ed ? (
        <>
          <button
            type="button"
            className="flex-1 rounded-[8px] px-3 py-[7px] font-semibold"
            style={{ background: 'var(--btn)' }}
            onClick={() => {
              document.querySelector('[data-k="name"]')?.focus();
              toast('Haz clic en cualquier texto para editarlo');
            }}
          >
            Editar perfil
          </button>
          <button
            type="button"
            className="flex-1 rounded-[8px] px-3 py-[7px] font-semibold"
            style={{ background: 'var(--btn)' }}
            onClick={() => toast('Botón de muestra: no envía nada')}
          >
            Compartir perfil
          </button>
        </>
      ) : (
        <>
          <button
            type="button"
            className="flex-1 rounded-[8px] px-3 py-[7px] font-semibold"
            style={profile.followed ? { background: 'var(--btn)' } : { background: '#0095f6', color: '#fff' }}
            onClick={() => updateProfile((p) => ({ ...p, followed: !p.followed }))}
          >
            {profile.followed ? 'Siguiendo' : 'Seguir'}
          </button>
          <button
            type="button"
            className="flex-1 rounded-[8px] px-3 py-[7px] font-semibold"
            style={{ background: 'var(--btn)' }}
            onClick={() => toast('Botón de muestra: no envía nada')}
          >
            Mensaje
          </button>
        </>
      )}
    </div>
  );

  return (
    <>
      {!pc && (
        <div className="flex justify-between items-center px-4 pt-4 pb-2 text-[20px] font-bold">
          {!ed && <ChevronLeft className="w-6 h-6" />}
          <EditableField fieldKey="user" value={profile.user} editable={ed} onChange={handleField('user')} />
          {ed ? <Menu className="w-6 h-6" /> : <Ellipsis className="w-6 h-6" />}
        </div>
      )}

      <div className={`flex ${pc ? 'gap-[70px] items-start px-[30px] pb-[30px]' : 'gap-5 px-4 py-2 items-center'}`}>
        <div
          className={`relative rounded-full p-[3px] flex-none ${
            pc ? 'w-[160px] h-[160px]' : 'w-[90px] h-[90px]'
          } ${ed ? 'cursor-pointer' : 'cursor-default'}`}
          style={{ background: 'linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)' }}
          title={ed ? 'Cambiar foto' : undefined}
          onClick={() => ed && fileRef.current?.click()}
        >
          <img
            src={profile.avatar}
            alt="Foto de perfil"
            className="w-full h-full rounded-full object-cover block border-[3px]"
            style={{ borderColor: 'var(--bg)' }}
          />
          {ed && (
            <span
              className="absolute right-0 bottom-0 w-[30px] h-[30px] rounded-full bg-[#0095f6] text-white border-[3px] grid place-items-center text-[18px]"
              style={{ borderColor: 'var(--bg)' }}
            >
              +
            </span>
          )}
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
        </div>

        <div className="flex-1 min-w-0">
          {pc && (
            <div className="flex items-center text-[20px] font-bold p-0 justify-start">
              <EditableField fieldKey="user" value={profile.user} editable={ed} onChange={handleField('user')} />
            </div>
          )}
          {stats}
          {pc && (
            <>
              {bio}
              {buttons}
            </>
          )}
        </div>
      </div>

      {!pc && (
        <>
          {bio}
          {buttons}
        </>
      )}
    </>
  );
}
