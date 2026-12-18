import { useEffect, useRef, useState } from 'react';
import { Check, Clock, Flower2, Leaf, Moon, Snowflake, Sun, Sunset } from 'lucide-react';
import {
  SEASON_META,
  type ActiveSeason,
  type SeasonPreference,
} from '../utils/seasonUtils';
import {
  THEME_META,
  type ActiveTheme,
  type ThemePreference,
} from '../utils/themeUtils';

interface ThemeSwitcherProps {
  preference: ThemePreference;
  activeTheme: ActiveTheme;
  seasonPreference: SeasonPreference;
  activeSeason: ActiveSeason;
  onSelectPreference: (pref: ThemePreference) => void;
  onSelectSeasonPreference: (pref: SeasonPreference) => void;
}

function ThemeIcon({ theme, size = 14 }: { theme: ActiveTheme; size?: number }) {
  if (theme === 'day') return <Sun size={size} aria-hidden="true" />;
  if (theme === 'evening') return <Sunset size={size} aria-hidden="true" />;
  return <Moon size={size} aria-hidden="true" />;
}

function SeasonIcon({ season, size = 13 }: { season: ActiveSeason; size?: number }) {
  if (season === 'spring') return <Flower2 size={size} aria-hidden="true" />;
  if (season === 'summer') return <Sun size={size} aria-hidden="true" />;
  if (season === 'autumn') return <Leaf size={size} aria-hidden="true" />;
  return <Snowflake size={size} aria-hidden="true" />;
}

export function ThemeSwitcher({
  preference,
  activeTheme,
  seasonPreference,
  activeSeason,
  onSelectPreference,
  onSelectSeasonPreference,
}: ThemeSwitcherProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const currentLabel = THEME_META[activeTheme].label;
  const currentSeasonLabel = SEASON_META[activeSeason].label;

  const themeOptions: { id: ThemePreference; label: string; sub: string }[] = [
    { id: 'auto', label: 'Otomatik', sub: `Saate göre (${currentLabel})` },
    { id: 'day', label: THEME_META.day.label, sub: 'Aydınlık bahçe ışığı' },
    { id: 'evening', label: THEME_META.evening.label, sub: 'Sıcak günbatımı tonları' },
    { id: 'night', label: THEME_META.night.label, sub: 'Yıldızlı gece bahçesi' },
  ];

  const seasonOptions: { id: SeasonPreference; label: string }[] = [
    { id: 'auto', label: `Oto (${currentSeasonLabel})` },
    { id: 'spring', label: 'İlkbahar' },
    { id: 'summer', label: 'Yaz' },
    { id: 'autumn', label: 'Sonbahar' },
    { id: 'winter', label: 'Kış' },
  ];

  return (
    <div className="theme-switcher" ref={wrapRef}>
      <button
        type="button"
        className={`header-pill header-pill--theme ${activeTheme !== 'day' ? 'is-dark-pill' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Atmosfer: ${currentLabel}, ${currentSeasonLabel}`}
        data-testid="theme-switcher-btn"
      >
        <ThemeIcon theme={activeTheme} size={14} />
        <span className="header-pill__label header-pill__label--theme">{currentLabel}</span>
      </button>

      {open && (
        <div
          className="theme-menu"
          role="menu"
          aria-label="Atmosfer, ışık ve mevsim seçimi"
          data-testid="theme-menu"
        >
          <div className="theme-menu__title">Bahçe Işığı</div>
          {themeOptions.map((opt) => {
            const isSelected = preference === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                className={`theme-menu__item ${isSelected ? 'is-selected' : ''}`}
                onClick={() => onSelectPreference(opt.id)}
                data-testid={`theme-option-${opt.id}`}
              >
                <span className="theme-menu__icon">
                  {opt.id === 'auto' ? (
                    <Clock size={14} aria-hidden="true" />
                  ) : (
                    <ThemeIcon theme={opt.id} size={14} />
                  )}
                </span>
                <span className="theme-menu__text">
                  <span className="theme-menu__label">{opt.label}</span>
                  <span className="theme-menu__sub">{opt.sub}</span>
                </span>
                {isSelected && <Check size={14} className="theme-menu__check" aria-hidden="true" />}
              </button>
            );
          })}

          <div className="theme-menu__divider" />
          <div className="theme-menu__title theme-menu__title--row">
            <span>Mevsim Atmosferi</span>
            <span className="theme-menu__season-hint">
              {SEASON_META[activeSeason].atmosphereLabel}
            </span>
          </div>

          <div className="season-chip-grid">
            {seasonOptions.map((opt) => {
              const isSelected = seasonPreference === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  className={`season-chip ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => onSelectSeasonPreference(opt.id)}
                  data-testid={`season-option-${opt.id}`}
                >
                  {opt.id !== 'auto' && <SeasonIcon season={opt.id} size={12} />}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
