import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Sparkles, Wind, X } from 'lucide-react';

interface BreathingModalProps {
  onClose: () => void;
}

type BreathPhase = 'inhale' | 'hold' | 'exhale';

interface PhaseConfig {
  id: BreathPhase;
  label: string;
  guidance: string;
  durationSec: number;
}

const PHASES: PhaseConfig[] = [
  { id: 'inhale', label: 'Nefes Al', guidance: 'Burnundan yavaşça ve derin nefes al', durationSec: 4 },
  { id: 'hold', label: 'Tut', guidance: 'Sakinliği içinde yumuşakça hisset', durationSec: 4 },
  { id: 'exhale', label: 'Yavaşça Ver', guidance: 'Omuzlarını bırak, tüm yorgunluğu ver', durationSec: 6 },
];

const TOTAL_CYCLES = 4; // 4 × 14s = 56s (~1 minute peaceful flower breath)

export function BreathingModal({ onClose }: BreathingModalProps) {
  const [running, setRunning] = useState(true);
  const [completed, setCompleted] = useState(false);
  const [cycle, setCycle] = useState(1);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(PHASES[0].durationSec);

  // Escape to close
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  // 1-second phase stepper
  useEffect(() => {
    if (!running || completed) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;

        // Advance phase or cycle
        if (phaseIdx < PHASES.length - 1) {
          const nextIdx = phaseIdx + 1;
          setPhaseIdx(nextIdx);
          return PHASES[nextIdx].durationSec;
        }

        if (cycle < TOTAL_CYCLES) {
          setCycle((c) => c + 1);
          setPhaseIdx(0);
          return PHASES[0].durationSec;
        }

        setCompleted(true);
        setRunning(false);
        return 0;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [running, completed, phaseIdx, cycle]);

  const currentPhase = PHASES[phaseIdx];

  const handleRestart = () => {
    setCompleted(false);
    setRunning(true);
    setCycle(1);
    setPhaseIdx(0);
    setSecondsLeft(PHASES[0].durationSec);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="breathing-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      data-testid="breathing-modal"
    >
      <div className="modal-card modal-card--breathing">
        <div className="modal-card__header">
          <div className="modal-card__title-group">
            <Wind size={18} aria-hidden="true" />
            <div>
              <h2 id="breathing-modal-title" className="modal-card__title">
                1 Dakikalık Çiçek Nefesi
              </h2>
              <p className="modal-card__sub">4 sn al · 4 sn tut · 6 sn yavaşça ver</p>
            </div>
          </div>
          <button
            type="button"
            className="drawer-panel__close"
            onClick={onClose}
            aria-label="Nefes molasını kapat"
            data-testid="close-breathing-btn"
          >
            <X size={18} />
          </button>
        </div>

        {/* Blooming Lotus/Peony Breath Visual */}
        <div className="breath-stage">
          <div
            className={`breath-flower breath-flower--${completed ? 'done' : currentPhase.id} ${running ? 'is-running' : 'is-paused'}`}
            aria-hidden="true"
          >
            <div className="breath-flower__halo" />
            <svg className="breath-flower__svg" viewBox="0 0 200 200" fill="none">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                <ellipse
                  key={`outer-${angle}`}
                  cx="100"
                  cy="54"
                  rx="22"
                  ry="44"
                  transform={`rotate(${angle} 100 100)`}
                  fill="currentColor"
                  fillOpacity="0.22"
                  stroke="currentColor"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                />
              ))}
              {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((angle) => (
                <ellipse
                  key={`inner-${angle}`}
                  cx="100"
                  cy="66"
                  rx="15"
                  ry="32"
                  transform={`rotate(${angle} 100 100)`}
                  fill="currentColor"
                  fillOpacity="0.34"
                  stroke="currentColor"
                  strokeOpacity="0.7"
                  strokeWidth="1.1"
                />
              ))}
              <circle cx="100" cy="100" r="18" fill="var(--gold-accent)" fillOpacity="0.72" />
            </svg>
          </div>

          {completed ? (
            <div className="breath-cue" data-testid="breathing-complete">
              <span className="breath-cue__phase">
                <Sparkles size={17} aria-hidden="true" /> Harika Hissettin
              </span>
              <p className="breath-cue__guidance">
                Omuzların biraz daha hafifledi. İstersen bahçeye dön, istersen bir tur daha nefes al.
              </p>
            </div>
          ) : (
            <div className="breath-cue">
              <span className="breath-cue__count" data-testid="breathing-seconds">
                {secondsLeft}
              </span>
              <span className="breath-cue__phase" data-testid="breathing-phase">
                {currentPhase.label}
              </span>
              <p className="breath-cue__guidance">{currentPhase.guidance}</p>
              <span className="breath-cue__cycle">
                Döngü {cycle} / {TOTAL_CYCLES}
              </span>
            </div>
          )}
        </div>

        <div className="breath-controls">
          {!completed && (
            <button
              type="button"
              className="btn-botanical-primary"
              onClick={() => setRunning((r) => !r)}
              data-testid="breathing-toggle-btn"
            >
              {running ? <Pause size={16} /> : <Play size={16} />}
              <span>{running ? 'Duraklat' : 'Devam Et'}</span>
            </button>
          )}
          <button
            type="button"
            className="header-pill"
            onClick={handleRestart}
            data-testid="breathing-restart-btn"
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Baştan Başla</span>
          </button>
        </div>
      </div>
    </div>
  );
}
