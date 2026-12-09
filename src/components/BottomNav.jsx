import { Heart, House, Search, SquarePlus } from 'lucide-react';

/**
 * Navigation bar: bottom bar on mobile, left sidebar on PC.
 */
export function BottomNav({ avatar, editable, isPc, onNewPost }) {
  const items = [
    { icon: House, label: 'Inicio', action: null },
    { icon: Search, label: 'Buscar', action: null },
    ...(editable ? [{ icon: SquarePlus, label: 'Crear', action: onNewPost }] : []),
    { icon: Heart, label: 'Notificaciones', action: null },
  ];

  return (
    <nav
      className={
        isPc
          ? 'order-[-1] flex flex-col justify-start items-stretch w-[220px] gap-[6px] border-r px-3 py-6'
          : 'flex justify-around items-center p-[10px] border-t'
      }
      style={{ borderColor: 'var(--line)' }}
    >
      <b className={isPc ? 'block text-[20px] px-3 pb-5' : 'hidden'}>SocialPreview</b>

      {items.map(({ icon: Icon, label, action }) => (
        <button
          key={label}
          type="button"
          aria-label={label}
          onClick={action || undefined}
          className={`flex gap-[14px] items-center ${isPc ? 'p-3' : 'p-1'}`}
        >
          <Icon className="w-6 h-6" />
          <span className={isPc ? 'inline' : 'hidden'}>{label}</span>
        </button>
      ))}

      <button type="button" className={`flex gap-[14px] items-center ${isPc ? 'p-3' : 'p-1'}`}>
        <img src={avatar} alt="" className="w-[26px] h-[26px] rounded-full object-cover" />
        <span className={isPc ? 'inline' : 'hidden'}>Perfil</span>
      </button>
    </nav>
  );
}
