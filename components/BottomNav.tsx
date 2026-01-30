'use client';

import Link from 'next/link';

interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  {
    id: 'home',
    label: 'Accueil',
    href: '/home',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
    ),
  },
  {
    id: 'chart',
    label: 'Thème',
    href: '/chart',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v4m0 12v4M2 12h4m12 0h4" />
      </svg>
    ),
  },
  {
    id: 'calendar',
    label: 'Calendrier',
    href: '/calendar',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M3 10h18M8 2v4M16 2v4" />
      </svg>
    ),
  },
  {
    id: 'synastry',
    label: 'Synastrie',
    href: '/synastry',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
];

export default function BottomNav({ active }: { active: string }) {
  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 h-20 bg-[var(--aurea-cream)] border-t border-[var(--aurea-cream-dark)] flex justify-around items-start pt-3 z-50"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 12px)' }}
    >
      {navItems.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          className={`flex flex-col items-center gap-1 px-4 py-1 transition-opacity ${
            active === item.id ? 'opacity-100' : 'opacity-30'
          }`}
        >
          <div className="w-6 h-6">{item.icon}</div>
          <span className="text-[9px] uppercase tracking-wide">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}

// Version étendue avec plus d'onglets
export function BottomNavExtended({ active }: { active: string }) {
  const extendedItems: NavItem[] = [
    ...navItems.slice(0, 2),
    {
      id: 'journal',
      label: 'Journal',
      href: '/journal',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 20h9M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      ),
    },
    ...navItems.slice(2),
  ];

  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 h-20 bg-[var(--aurea-cream)] border-t border-[var(--aurea-cream-dark)] flex justify-around items-start pt-3 z-50"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 12px)' }}
    >
      {extendedItems.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          className={`flex flex-col items-center gap-1 px-2 py-1 transition-opacity ${
            active === item.id ? 'opacity-100' : 'opacity-30'
          }`}
        >
          <div className="w-5 h-5">{item.icon}</div>
          <span className="text-[8px] uppercase tracking-wide">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}
