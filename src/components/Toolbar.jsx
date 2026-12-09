import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Copy, Download, Maximize2, Plus, Trash2 } from 'lucide-react';
import { ConfirmButton } from './ConfirmButton.jsx';

/**
 * Top-right floating toolbar and dropdown menu for profile management, view modes, fullscreen, and HTML export.
 */
export function Toolbar({
  profiles,
  activeIndex,
  profile,
  updateProfile,
  onSelectProfile,
  onStepProfile,
  onNewProfile,
  onDuplicateProfile,
  onDeleteProfile,
  onEnterFullscreen,
  onExportHtml,
  onReset,
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const ed = !profile.visit;
  const pc = profile.mode === 'pc';

  useEffect(() => {
    const onDocClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const btnCls = (active) =>
    `rounded-[8px] px-3 py-[7px] font-semibold text-left flex items-center gap-2 ${
      active
        ? 'bg-[#0095f6] text-white'
        : profile.dark
          ? 'bg-[#262626] text-[#f5f5f5]'
          : 'bg-[#efefef] text-black'
    }`;

  const pillCls = `rounded-[8px] px-2.5 py-[7px] font-semibold flex items-center gap-1.5 ${
    profile.dark ? 'bg-[#262626] text-[#f5f5f5]' : 'bg-white text-black'
  }`;

  return (
    <div id="tools" ref={containerRef} className="relative z-10 flex items-center justify-end gap-2 p-[10px]">
      {profiles.length > 1 && (
        <div
          className={`flex items-center gap-1 rounded-[8px] px-1.5 py-1 ${
            profile.dark ? 'bg-[#262626] text-[#f5f5f5]' : 'bg-white text-black'
          }`}
        >
          <button
            type="button"
            aria-label="Perfil anterior"
            title="Perfil anterior (←)"
            onClick={() => onStepProfile(-1)}
            className="p-1 rounded hover:opacity-75"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-[12px] font-semibold px-1 max-w-[110px] truncate">
            {activeIndex + 1}/{profiles.length} · @{profile.user}
          </span>
          <button
            type="button"
            aria-label="Siguiente perfil"
            title="Siguiente perfil (→)"
            onClick={() => onStepProfile(1)}
            className="p-1 rounded hover:opacity-75"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      <button
        type="button"
        aria-label="Nuevo perfil"
        title="Nuevo perfil"
        onClick={onNewProfile}
        className={pillCls}
      >
        <Plus className="w-4 h-4" />
        <span className="hidden sm:inline">Nuevo perfil</span>
      </button>

      <button
        type="button"
        aria-label="Exportar HTML"
        title="Exportar perfil a HTML"
        onClick={onExportHtml}
        className={pillCls}
      >
        <Download className="w-4 h-4" />
        <span className="hidden sm:inline">Exportar HTML</span>
      </button>

      <button
        type="button"
        aria-label="Pantalla completa"
        title="Pantalla completa"
        onClick={onEnterFullscreen}
        className={pillCls}
      >
        <Maximize2 className="w-4 h-4" />
      </button>

      <button
        type="button"
        aria-label="Menú de opciones"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`rounded-[8px] px-3 py-[7px] font-semibold ${
          profile.dark ? 'bg-[#262626] text-[#f5f5f5]' : 'bg-white text-black'
        }`}
      >
        ☰
      </button>

      {open && (
        <div
          id="menu"
          className={`absolute top-full right-[10px] flex flex-col gap-[6px] w-[250px] max-h-[75vh] overflow-auto p-2 rounded-[12px] shadow-[0_8px_30px_#0006] ${
            profile.dark ? 'bg-[#1c1c1c] border border-[#363636]' : 'bg-white'
          }`}
        >
          <div className="text-[11px] font-bold uppercase tracking-wider opacity-60 px-1 pt-0.5">
            Perfiles ({profiles.length})
          </div>

          <div className="flex flex-col gap-1 max-h-[140px] overflow-y-auto">
            {profiles.map((p) => {
              const isActive = p.id === profile.id;
              return (
                <div key={p.id} className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onSelectProfile(p.id)}
                    className={`flex-1 min-w-0 rounded-[8px] px-2.5 py-[6px] text-left flex items-center gap-2 font-semibold ${
                      isActive
                        ? 'bg-[#0095f6] text-white'
                        : profile.dark
                          ? 'bg-[#262626] text-[#f5f5f5]'
                          : 'bg-[#efefef] text-black'
                    }`}
                  >
                    <img src={p.avatar} alt="" className="w-5 h-5 rounded-full object-cover flex-none" />
                    <span className="truncate">@{p.user}</span>
                  </button>
                  {profiles.length > 1 && (
                    <ConfirmButton
                      ariaLabel={`Eliminar perfil ${p.user}`}
                      confirmLabel="¿Borrar?"
                      onConfirm={() => onDeleteProfile(p.id)}
                      className={`rounded-[8px] px-2 py-[7px] text-[12px] font-semibold ${
                        profile.dark ? 'bg-[#262626] text-[#f5f5f5]' : 'bg-[#efefef] text-black'
                      }`}
                      confirmClassName="!bg-[#ed4956] !text-white"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </ConfirmButton>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex gap-1.5">
            <button
              type="button"
              className={`${btnCls(false)} flex-1 justify-center text-[12px]`}
              onClick={() => {
                onNewProfile();
                setOpen(false);
              }}
            >
              <Plus className="w-3.5 h-3.5" /> Nuevo
            </button>
            <button
              type="button"
              className={`${btnCls(false)} flex-1 justify-center text-[12px]`}
              onClick={() => {
                onDuplicateProfile();
                setOpen(false);
              }}
            >
              <Copy className="w-3.5 h-3.5" /> Duplicar
            </button>
          </div>

          <hr className={profile.dark ? 'border-[#363636] my-0.5' : 'border-[#dbdbdb] my-0.5'} />

          <button type="button" className={btnCls(ed)} onClick={() => updateProfile({ visit: false })}>
            ✏️ Modo edición
          </button>
          <button type="button" className={btnCls(!ed)} onClick={() => updateProfile({ visit: true })}>
            👁 Modo normal
          </button>
          <button type="button" className={btnCls(!pc)} onClick={() => updateProfile({ mode: 'mobile' })}>
            Móvil
          </button>
          <button type="button" className={btnCls(pc)} onClick={() => updateProfile({ mode: 'pc' })}>
            PC
          </button>
          <button type="button" className={btnCls(profile.grid !== '11')} onClick={() => updateProfile({ grid: '34' })}>
            Grid 3:4
          </button>
          <button type="button" className={btnCls(profile.grid === '11')} onClick={() => updateProfile({ grid: '11' })}>
            Grid 1:1
          </button>
          <button type="button" className={btnCls(false)} onClick={() => updateProfile((p) => ({ ...p, dark: !p.dark }))}>
            {profile.dark ? 'Tema claro' : 'Tema oscuro'}
          </button>
          <button
            type="button"
            className={btnCls(false)}
            onClick={() => {
              setOpen(false);
              onEnterFullscreen();
            }}
          >
            <Maximize2 className="w-4 h-4" /> Pantalla completa
          </button>
          <button
            type="button"
            className={btnCls(false)}
            onClick={() => {
              setOpen(false);
              onExportHtml();
            }}
          >
            <Download className="w-4 h-4" /> Exportar HTML
          </button>
          {ed && (
            <ConfirmButton
              confirmLabel="¿Borrar todo? Pulsa otra vez"
              className={btnCls(false)}
              onConfirm={() => {
                setOpen(false);
                onReset();
              }}
            >
              Reiniciar perfil
            </ConfirmButton>
          )}
        </div>
      )}
    </div>
  );
}
