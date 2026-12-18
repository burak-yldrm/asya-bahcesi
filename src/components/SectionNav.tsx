import { useEffect, useState } from 'react';
import {
  Clock,
  Compass,
  Flower2,
  Heart,
  Hourglass,
  Mail,
  Sparkles,
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: 'note' | 'countdown' | 'mood' | 'envelopes' | 'jar' | 'date';
}

const NAV_ITEMS: NavItem[] = [
  { id: 'gunun-notu', label: 'Günün Notu', icon: 'note' },
  { id: 'sayac', label: 'Sayaç', icon: 'countdown' },
  { id: 'ruh-hali', label: 'Ruh Hali', icon: 'mood' },
  { id: 'zarflar', label: 'Zarflar', icon: 'envelopes' },
  { id: 'kavanoz', label: 'Kavanoz & Defter', icon: 'jar' },
  { id: 'randevu-kapsul', label: 'Randevu & Kapsül', icon: 'date' },
];

function NavIcon({ kind }: { kind: NavItem['icon'] }) {
  switch (kind) {
    case 'note':
      return <Sparkles size={13} aria-hidden="true" />;
    case 'countdown':
      return <Clock size={13} aria-hidden="true" />;
    case 'mood':
      return <Flower2 size={13} aria-hidden="true" />;
    case 'envelopes':
      return <Mail size={13} aria-hidden="true" />;
    case 'jar':
      return <Heart size={13} aria-hidden="true" />;
    case 'date':
      return <Compass size={13} aria-hidden="true" />;
  }
}

export function SectionNav() {
  const [activeId, setActiveId] = useState<string>('gunun-notu');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -62% 0px',
        threshold: 0.01,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleJump = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      className="section-nav"
      aria-label="Bahçe bölümleri"
      data-testid="section-nav"
    >
      <div className="section-nav__inner">
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`section-nav__pill ${isActive ? 'is-active' : ''}`}
              aria-current={isActive ? 'location' : undefined}
              onClick={() => handleJump(item.id)}
              data-testid={`nav-jump-${item.id}`}
            >
              <NavIcon kind={item.icon} />
              <span>{item.label}</span>
            </button>
          );
        })}
        <span className="sr-only" aria-hidden="true">
          <Hourglass size={12} />
        </span>
      </div>
    </nav>
  );
}
