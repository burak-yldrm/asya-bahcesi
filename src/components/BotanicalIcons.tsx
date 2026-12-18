import type { MoodId } from '../data/moodCards';

interface FlowerIconProps {
  moodId: MoodId;
  size?: number;
  className?: string;
}

/**
 * Her ruh halinin sembol çiçeği için özel ince çizgili botanik SVG illüstrasyonlar
 */
export function BotanicalFlowerIcon({ moodId, size = 34, className = '' }: FlowerIconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
    'aria-hidden': true as const,
  };

  switch (moodId) {
    // Lavanta (Huzurlu)
    case 'huzurlu':
      return (
        <svg {...common}>
          <path d="M24 41V13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M24 34C20 32 17 29 15 26" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M24 31C28 29 31 26 33 23" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
          <ellipse cx="24" cy="11" rx="2.5" ry="3.8" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.3" />
          <ellipse cx="20.2" cy="16.5" rx="2.4" ry="3.2" transform="rotate(-24 20.2 16.5)" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.3" />
          <ellipse cx="27.8" cy="16.5" rx="2.4" ry="3.2" transform="rotate(24 27.8 16.5)" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.3" />
          <ellipse cx="20" cy="22.8" rx="2.4" ry="3.2" transform="rotate(-24 20 22.8)" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.3" />
          <ellipse cx="28" cy="22.8" rx="2.4" ry="3.2" transform="rotate(24 28 22.8)" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );

    // Ayçiçeği (Mutlu & Enerjik)
    case 'mutlu':
      return (
        <svg {...common}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <ellipse
              key={angle}
              cx="24"
              cy="12"
              rx="3"
              ry="6.5"
              transform={`rotate(${angle} 24 24)`}
              fill="currentColor"
              fillOpacity="0.18"
              stroke="currentColor"
              strokeWidth="1.3"
            />
          ))}
          <circle cx="24" cy="24" r="6.2" fill="currentColor" fillOpacity="0.26" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="22.2" cy="22.5" r="0.9" fill="currentColor" />
          <circle cx="25.8" cy="22.5" r="0.9" fill="currentColor" />
          <circle cx="24" cy="25.6" r="0.9" fill="currentColor" />
        </svg>
      );

    // Pembe Şakayık (Romantik & Özlemli)
    case 'romantik':
      return (
        <svg {...common}>
          <path
            d="M24 37C16.5 37 11 31.8 11 24.5C11 18.8 15.2 14.5 20.5 14.2C21.6 11.4 24 10 24 10C24 10 26.4 11.4 27.5 14.2C32.8 14.5 37 18.8 37 24.5C37 31.8 31.5 37 24 37Z"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M24 33C19 33 15.5 29.4 15.5 24.8C15.5 20.6 18.8 17.6 24 17.6C29.2 17.6 32.5 20.6 32.5 24.8C32.5 29.4 29 33 24 33Z"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <path
            d="M24 28.5C21.5 28.5 19.8 26.8 19.8 24.6C19.8 22.6 21.6 21.2 24 21.2C26.4 21.2 28.2 22.6 28.2 24.6"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path d="M24 37V42" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    // Papatya (Yorgun)
    case 'yorgun':
      return (
        <svg {...common}>
          {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((angle) => (
            <ellipse
              key={angle}
              cx="24"
              cy="12.5"
              rx="2.3"
              ry="6"
              transform={`rotate(${angle} 24 24)`}
              fill="currentColor"
              fillOpacity="0.12"
              stroke="currentColor"
              strokeWidth="1.25"
            />
          ))}
          <circle cx="24" cy="24" r="5" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );

    // Sümbül (Duygusal & Hassas)
    case 'duygusal':
      return (
        <svg {...common}>
          <path d="M24 41C24 34 24 22 24 12" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
          <path d="M24 39C18 36 14 31 13 24" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M24 39C30 36 34 31 35 24" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
          <circle cx="24" cy="11.5" r="3" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="19.5" cy="16.5" r="3" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="28.5" cy="16.5" r="3" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="20" cy="23" r="3" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="28" cy="23" r="3" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="24" cy="27.5" r="2.7" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );

    // Okaliptüs (Stresli & Bunalmış)
    case 'stresli':
      return (
        <svg {...common}>
          <path d="M24 41C24 30 23.5 19 25 9" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
          <ellipse cx="17.5" cy="31" rx="5.2" ry="4" transform="rotate(-18 17.5 31)" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.3" />
          <ellipse cx="30.8" cy="27.5" rx="5.2" ry="4" transform="rotate(16 30.8 27.5)" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.3" />
          <ellipse cx="18" cy="21" rx="4.8" ry="3.6" transform="rotate(-14 18 21)" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.3" />
          <ellipse cx="30.2" cy="17.5" rx="4.4" ry="3.4" transform="rotate(14 30.2 17.5)" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.3" />
          <ellipse cx="24.5" cy="10.5" rx="3.2" ry="4.2" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );

    // Manolya (İlham Dolu)
    case 'ilhamli':
      return (
        <svg {...common}>
          <path
            d="M24 9C27.5 14.5 29 21 24 29C19 21 20.5 14.5 24 9Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <path
            d="M12 19C17.5 19.5 22 22.5 24 29C17.5 29.5 13 26 12 19Z"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <path
            d="M36 19C30.5 19.5 26 22.5 24 29C30.5 29.5 35 26 36 19Z"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <path d="M24 29V40" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
          <path d="M24 35C27.5 34.5 30 33 32 30.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    // Kardelen (Morali Bozuk)
    case 'kirgin':
      return (
        <svg {...common}>
          <path d="M18 41C18 28 19 16 25 13C29 11 32 14 31 19" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
          <path d="M18 40C14 34 12.5 28 13.5 22" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <path
            d="M31 19C27 22 25.5 26.5 27.5 30.5C30 28.5 31.5 24.5 31 19Z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <path
            d="M31 19C35 22 36.5 26.5 34.5 30.5C32 28.5 30.5 24.5 31 19Z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <path
            d="M31 20C29.5 24 29.5 28.5 31 31.5C32.5 28.5 32.5 24 31 20Z"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.25"
          />
        </svg>
      );
  }
}

export function FloralDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`floral-divider ${className}`} aria-hidden="true">
      <span className="floral-divider__line" />
      <svg width="46" height="18" viewBox="0 0 46 18" fill="none">
        <path
          d="M23 2C24.8 5.5 24.8 8.5 23 11C21.2 8.5 21.2 5.5 23 2Z"
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M15 9C18 7.5 20.5 8 23 11C19.5 11.8 17 11.2 15 9Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M31 9C28 7.5 25.5 8 23 11C26.5 11.8 29 11.2 31 9Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <circle cx="8" cy="10" r="1.4" fill="currentColor" fillOpacity="0.45" />
        <circle cx="38" cy="10" r="1.4" fill="currentColor" fillOpacity="0.45" />
      </svg>
      <span className="floral-divider__line" />
    </div>
  );
}
