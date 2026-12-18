import { useEffect, useRef, useState } from 'react';
import { Layers, Lock, Music, Sparkles, Unlock } from 'lucide-react';
import { PERSONALIZE } from '../config/personalize';
import type { SpecialDay } from '../data/specialDays';

interface WelcomeCurtainProps {
  specialDays: SpecialDay[];
  onEnterWithMusic: () => void;
  onEnterQuietly: () => void;
}

const SESSION_UNLOCK_KEY = 'asya_garden_unlocked_session_v1';

function isInitiallyUnlocked(): boolean {
  if (!PERSONALIZE.lock.enabled) return true;
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(SESSION_UNLOCK_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * Zarif çiçek çelenkli giriş ekranı.
 * Kişiye özel 4 haneli tarih/şifre kilidi (etkinse) açıldığında müzikle bahçeye geçiş sunar.
 */
export function WelcomeCurtain({
  specialDays,
  onEnterWithMusic,
  onEnterQuietly,
}: WelcomeCurtainProps) {
  const [unlocked, setUnlocked] = useState<boolean>(() => isInitiallyUnlocked());
  const [code, setCode] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [shaking, setShaking] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const hasSpecial = specialDays.length > 0;
  const isMulti = specialDays.length > 1;
  const targetLen = PERSONALIZE.lock.passcode.length;

  useEffect(() => {
    if (!unlocked) {
      inputRef.current?.focus();
    }
  }, [unlocked]);

  const handleCodeChange = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, targetLen);
    setCode(digits);
    setErrorMsg(null);

    if (digits.length === targetLen) {
      if (digits === PERSONALIZE.lock.passcode) {
        setUnlocked(true);
        try {
          window.sessionStorage.setItem(SESSION_UNLOCK_KEY, '1');
        } catch {
          // ignore
        }
      } else {
        setShaking(true);
        setErrorMsg('Bu kod eşleşmedi, ipucuna bakıp tekrar dene.');
        window.setTimeout(() => {
          setShaking(false);
          setCode('');
        }, 480);
      }
    }
  };

  return (
    <div className="welcome-curtain" role="dialog" aria-modal="true" aria-labelledby="welcome-title">
      <div className="welcome-curtain__card">
        <div className="welcome-curtain__wreath-wrap">
          <img
            src="./images/botanical-wreath.jpg"
            alt=""
            className="welcome-curtain__wreath"
            aria-hidden="true"
          />
          <div className="welcome-curtain__monogram">
            <span className="welcome-curtain__eyebrow">
              {isMulti
                ? `Bugün ${specialDays.length} Özel Gün`
                : hasSpecial
                  ? 'Bugün Özel Bir Gün'
                  : 'Sana Özel'}
            </span>
            <h1 id="welcome-title" className="welcome-curtain__name">
              {PERSONALIZE.partnerName}
            </h1>
          </div>
        </div>

        {hasSpecial && (
          <div className="welcome-curtain__special-stack">
            {isMulti ? (
              <div className="welcome-curtain__special-pill">
                <Layers size={14} aria-hidden="true" />
                <span>{specialDays.map((d) => d.badge.split('•')[0].trim()).join(' & ')}</span>
              </div>
            ) : (
              <div className="welcome-curtain__special-pill">
                <Sparkles size={14} aria-hidden="true" />
                <span>{specialDays[0].badge}</span>
              </div>
            )}
          </div>
        )}

        {!unlocked ? (
          <div className="lock-gate" data-testid="privacy-lock-gate">
            <div className="lock-gate__title">
              <Lock size={14} aria-hidden="true" />
              <span>Bahçenin Özel Anahtarı</span>
            </div>

            <div
              className={`lock-boxes ${targetLen > 4 ? 'lock-boxes--date' : ''} ${shaking ? 'is-shaking' : ''}`}
              onClick={() => inputRef.current?.focus()}
            >
              {Array.from({ length: targetLen }).map((_, idx) => {
                const digit = code[idx] ?? '';
                const isActive = idx === code.length;
                const showDateDot = targetLen === 8 && (idx === 2 || idx === 4);
                return (
                  <span key={idx} className="lock-slot-wrap" aria-hidden="true">
                    {showDateDot && <span className="lock-date-sep">.</span>}
                    <span
                      className={`lock-box ${digit ? 'is-filled' : ''} ${isActive ? 'is-cursor' : ''}`}
                    >
                      {digit ? '•' : ''}
                    </span>
                  </span>
                );
              })}

              <input
                ref={inputRef}
                type="tel"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={targetLen}
                value={code}
                onChange={(e) => handleCodeChange(e.target.value)}
                aria-label={`${targetLen} haneli özel giriş kodu`}
                className="lock-hidden-input"
                data-testid="lock-passcode-input"
              />
            </div>

            {errorMsg ? (
              <p className="lock-gate__error" role="alert" data-testid="lock-error">
                {errorMsg}
              </p>
            ) : (
              <p className="lock-gate__hint">{PERSONALIZE.lock.hint}</p>
            )}
          </div>
        ) : (
          <>
            {PERSONALIZE.lock.enabled && (
              <span className="lock-unlocked-pill" data-testid="lock-unlocked-badge">
                <Unlock size={13} aria-hidden="true" />
                <span>Bahçenin kapısı açıldı</span>
              </span>
            )}

            <p className="welcome-curtain__note">{PERSONALIZE.welcomeNote}</p>

            <div className="welcome-curtain__actions">
              <button
                type="button"
                className="btn-botanical-primary"
                onClick={onEnterWithMusic}
                data-testid="enter-with-music-btn"
              >
                <Music size={17} aria-hidden="true" />
                <span>Müziği Aç ve Bahçeye Gir</span>
              </button>

              <button
                type="button"
                className="btn-botanical-ghost"
                onClick={onEnterQuietly}
                data-testid="enter-quietly-btn"
              >
                Şimdilik sessiz devam et
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
