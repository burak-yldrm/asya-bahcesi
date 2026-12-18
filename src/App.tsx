import { useCallback, useEffect, useMemo, useState } from 'react';
import { CalendarHeart, Flower, Sparkles } from 'lucide-react';
import { ambientMusicEngine, type SoundscapeId } from './audio/ambientMusicEngine';
import { BreathingModal } from './components/BreathingModal';
import { CountdownSection } from './components/CountdownSection';
import { DateIdeasSection } from './components/DateIdeasSection';
import { FloatingPetals } from './components/FloatingPetals';
import { LoveJarSection } from './components/LoveJarSection';
import { MoodSelectorSection } from './components/MoodSelectorSection';
import { MusicPlayer } from './components/MusicPlayer';
import { OpenWhenSection } from './components/OpenWhenSection';
import { SectionNav } from './components/SectionNav';
import { SpecialDayHero } from './components/SpecialDayHero';
import { SpecialDaysDrawer } from './components/SpecialDaysDrawer';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { TimeCapsuleSection } from './components/TimeCapsuleSection';
import { TogetherTimeCard } from './components/TogetherTimeCard';
import { WelcomeCurtain } from './components/WelcomeCurtain';
import { WishJournalSection } from './components/WishJournalSection';
import { PERSONALIZE } from './config/personalize';
import type { MoodId } from './data/moodCards';
import {
  getDailyPoeticNote,
  getSpecialDaysForDate,
  getUpcomingSpecialDayGroups,
  type SpecialDay,
} from './data/specialDays';
import { toDateKey } from './utils/dateUtils';
import {
  getMoodForDate,
  loadMoodHistory,
  saveMoodForDate,
  type MoodEntry,
} from './utils/moodStorage';
import {
  loadSeasonPreference,
  resolveActiveSeason,
  saveSeasonPreference,
  type SeasonPreference,
} from './utils/seasonUtils';
import {
  loadThemePreference,
  resolveActiveTheme,
  saveThemePreference,
  type ActiveTheme,
  type ThemePreference,
} from './utils/themeUtils';

const META_THEME_COLORS: Record<ActiveTheme, string> = {
  day: '#FAF6F0',
  evening: '#21181C',
  night: '#101716',
};

export function App() {
  const [today, setToday] = useState<Date>(() => new Date());
  const [entered, setEntered] = useState(false);

  // Automatic Day / Evening / Night theme synced to local clock
  const [themePreference, setThemePreference] = useState<ThemePreference>(() =>
    loadThemePreference()
  );
  const activeTheme = useMemo(
    () => resolveActiveTheme(themePreference, today),
    [themePreference, today]
  );

  // Automatic 4-Season Atmosphere (Spring / Summer / Autumn / Winter)
  const [seasonPreference, setSeasonPreference] = useState<SeasonPreference>(() =>
    loadSeasonPreference()
  );
  const activeSeason = useMemo(
    () => resolveActiveSeason(seasonPreference, today),
    [seasonPreference, today]
  );

  // Music & birdsong state synced with studio audio engine
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(() => ambientMusicEngine.getVolume());
  const [soundscape, setSoundscape] = useState<SoundscapeId>(() =>
    ambientMusicEngine.getSoundscape()
  );
  const [birdsEnabled, setBirdsEnabled] = useState(() => ambientMusicEngine.getBirdsEnabled());

  // Ambient & modal state
  const [petalsEnabled, setPetalsEnabled] = useState(true);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [breathingOpen, setBreathingOpen] = useState(false);
  const [previewSpecialDays, setPreviewSpecialDays] = useState<SpecialDay[] | null>(null);

  // Daily mood selection & history
  const [selectedMoodId, setSelectedMoodId] = useState<MoodId | null>(() =>
    getMoodForDate(new Date())
  );
  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>(() => loadMoodHistory());

  // Apply active theme & season to <html> and mobile browser status bar color
  useEffect(() => {
    document.documentElement.dataset.theme = activeTheme;
    document.documentElement.dataset.season = activeSeason;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', META_THEME_COLORS[activeTheme]);
    }
  }, [activeTheme, activeSeason]);

  // Automatically track clock every 30s so Evening (18:00), Night (22:00), Day (06:00) & midnight refresh seamlessly
  useEffect(() => {
    const interval = window.setInterval(() => {
      const now = new Date();
      const dateChanged = toDateKey(now) !== toDateKey(today);
      const hourChanged = now.getHours() !== today.getHours();

      if (dateChanged || hourChanged) {
        setToday(now);
        if (dateChanged) {
          setSelectedMoodId(getMoodForDate(now));
        }
      }
    }, 30_000);
    return () => window.clearInterval(interval);
  }, [today]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      ambientMusicEngine.pause();
    };
  }, []);

  const actualSpecialDays = useMemo(() => getSpecialDaysForDate(today), [today]);
  const activeSpecialDays = previewSpecialDays ?? actualSpecialDays;
  const hasActiveSpecialDay = activeSpecialDays.length > 0;
  const dailyNote = useMemo(() => getDailyPoeticNote(today), [today]);

  const upcomingCountdownGroups = useMemo(
    () => getUpcomingSpecialDayGroups(today, undefined, false),
    [today]
  );
  const drawerSpecialDayGroups = useMemo(
    () => getUpcomingSpecialDayGroups(today, undefined, true),
    [today]
  );

  const handleSelectThemePreference = useCallback((pref: ThemePreference) => {
    setThemePreference(pref);
    saveThemePreference(pref);
  }, []);

  const handleSelectSeasonPreference = useCallback((pref: SeasonPreference) => {
    setSeasonPreference(pref);
    saveSeasonPreference(pref);
  }, []);

  const handleEnterWithMusic = useCallback(async () => {
    setEntered(true);
    const started = await ambientMusicEngine.play();
    setIsPlaying(started);
  }, []);

  const handleEnterQuietly = useCallback(() => {
    setEntered(true);
    setIsPlaying(false);
  }, []);

  const handleTogglePlay = useCallback(async () => {
    const next = await ambientMusicEngine.toggle();
    setIsPlaying(next);
  }, []);

  const handleVolumeChange = useCallback((nextVol: number) => {
    setVolume(nextVol);
    ambientMusicEngine.setVolume(nextVol);
  }, []);

  const handleSelectSoundscape = useCallback(async (nextId: SoundscapeId) => {
    setSoundscape(nextId);
    if (ambientMusicEngine.getIsPlaying()) {
      const playing = await ambientMusicEngine.switchSoundscape(nextId);
      setIsPlaying(playing);
      setBirdsEnabled(ambientMusicEngine.getBirdsEnabled());
    } else {
      await ambientMusicEngine.switchSoundscape(nextId);
      setBirdsEnabled(ambientMusicEngine.getBirdsEnabled());
      const playing = await ambientMusicEngine.play(nextId);
      setIsPlaying(playing);
    }
  }, []);

  const handleToggleBirds = useCallback(() => {
    const next = !ambientMusicEngine.getBirdsEnabled();
    ambientMusicEngine.setBirdsEnabled(next);
    setBirdsEnabled(next);
  }, []);

  const handleSelectMood = useCallback(
    (moodId: MoodId) => {
      setSelectedMoodId(moodId);
      const nextHistory = saveMoodForDate(today, moodId);
      setMoodHistory(nextHistory);
    },
    [today]
  );

  const handlePreviewDays = useCallback((days: SpecialDay[]) => {
    setPreviewSpecialDays(days);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div
      className={`garden-app garden-app--${activeTheme} ${hasActiveSpecialDay ? 'is-special-day' : ''}`}
      data-active-theme={activeTheme}
      data-active-season={activeSeason}
    >
      {/* Fine-art watercolor floral background accents */}
      <div className="botanical-backdrop" aria-hidden="true">
        <img
          src="./images/botanical-corner.jpg"
          alt=""
          className="botanical-backdrop__corner botanical-backdrop__corner--top-right"
        />
        <img
          src="./images/botanical-corner.jpg"
          alt=""
          className="botanical-backdrop__corner botanical-backdrop__corner--bottom-left"
        />
        <div className="botanical-backdrop__glow botanical-backdrop__glow--1" />
        <div className="botanical-backdrop__glow botanical-backdrop__glow--2" />
      </div>

      {/* Automatic 4-season atmosphere (blossoms / daisies / autumn leaves / winter snow) + night fireflies */}
      <FloatingPetals
        enabled={petalsEnabled}
        goldenBoost={hasActiveSpecialDay}
        theme={activeTheme}
        season={activeSeason}
      />

      {/* Entrance gate with privacy date lock & audio unlock */}
      {!entered && (
        <WelcomeCurtain
          specialDays={actualSpecialDays}
          onEnterWithMusic={handleEnterWithMusic}
          onEnterQuietly={handleEnterQuietly}
        />
      )}

      {/* Top Navigation */}
      <header className="site-header">
        <div className="site-header__inner">
          <div className="site-brand">
            <span className="site-brand__mark" aria-hidden="true">
              <Flower size={17} strokeWidth={1.7} />
            </span>
            <span className="site-brand__name">{PERSONALIZE.gardenTitle}</span>
          </div>

          <nav className="site-actions" aria-label="Bahçe kontrolleri">
            <ThemeSwitcher
              preference={themePreference}
              activeTheme={activeTheme}
              seasonPreference={seasonPreference}
              activeSeason={activeSeason}
              onSelectPreference={handleSelectThemePreference}
              onSelectSeasonPreference={handleSelectSeasonPreference}
            />

            <button
              type="button"
              className={`header-pill header-pill--petals ${petalsEnabled ? 'is-active' : ''}`}
              onClick={() => setPetalsEnabled((prev) => !prev)}
              aria-pressed={petalsEnabled}
              aria-label={petalsEnabled ? 'Mevsim efektini kapat' : 'Mevsim efektini aç'}
              title="Mevsim atmosferini aç/kapat"
            >
              <Sparkles size={14} aria-hidden="true" />
              <span className="header-pill__label header-pill__label--petals">Atmosfer</span>
            </button>

            <button
              type="button"
              className={`header-pill ${hasActiveSpecialDay ? 'is-accent' : ''}`}
              onClick={() => setCalendarOpen(true)}
              data-testid="open-calendar-btn"
            >
              <CalendarHeart size={14} aria-hidden="true" />
              <span className="header-pill__label">Özel Günler</span>
            </button>
          </nav>
        </div>

        {/* Sleek Botanical Section Quick-Navigation */}
        <SectionNav />
      </header>

      {/* Main Conservatory Content */}
      <main className={`garden-main ${entered ? 'is-visible' : ''}`}>
        <div id="gunun-notu" className="section-anchor">
          <SpecialDayHero
            today={today}
            activeSpecialDays={activeSpecialDays}
            isPreviewingSpecialDay={Boolean(previewSpecialDays)}
            dailyNote={dailyNote}
            onExitPreview={() => setPreviewSpecialDays(null)}
          />
        </div>

        <div id="sayac" className="section-anchor section-anchor--stack">
          <CountdownSection
            upcomingGroups={upcomingCountdownGroups}
            onOpenCalendar={() => setCalendarOpen(true)}
            onPreviewDays={handlePreviewDays}
          />

          <TogetherTimeCard onOpenBreathing={() => setBreathingOpen(true)} />
        </div>

        <div id="ruh-hali" className="section-anchor">
          <MoodSelectorSection
            today={today}
            activeTheme={activeTheme}
            selectedMoodId={selectedMoodId}
            moodHistory={moodHistory}
            onSelectMood={handleSelectMood}
            onOpenBreathing={() => setBreathingOpen(true)}
          />
        </div>

        <div id="zarflar" className="section-anchor">
          <OpenWhenSection />
        </div>

        <section
          id="kavanoz"
          className="conservatory-duo section-anchor"
          aria-label="Sevgi kavanozu ve dilek defteri"
        >
          <LoveJarSection activeTheme={activeTheme} />
          <WishJournalSection />
        </section>

        <section
          id="randevu-kapsul"
          className="conservatory-duo section-anchor"
          aria-label="Randevu kartları ve zaman kapsülü"
        >
          <DateIdeasSection />
          <TimeCapsuleSection />
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="site-footer">
        <p>
          {PERSONALIZE.partnerName} için özenle hazırlandı · Her yeni gün yeni bir çiçek, yeni bir
          söz.
        </p>
      </footer>

      {/* Persistent Peaceful Music & Birdsong Player */}
      {entered && (
        <MusicPlayer
          isPlaying={isPlaying}
          volume={volume}
          soundscape={soundscape}
          birdsEnabled={birdsEnabled}
          onTogglePlay={handleTogglePlay}
          onVolumeChange={handleVolumeChange}
          onSelectSoundscape={handleSelectSoundscape}
          onToggleBirds={handleToggleBirds}
        />
      )}

      {/* 1-Minute Blooming Flower Breathing Modal */}
      {breathingOpen && <BreathingModal onClose={() => setBreathingOpen(false)} />}

      {/* Special Days Calendar & Multi-Day Preview Drawer */}
      <SpecialDaysDrawer
        isOpen={calendarOpen}
        groups={drawerSpecialDayGroups}
        previewingIds={previewSpecialDays?.map((d) => d.id) ?? []}
        onClose={() => setCalendarOpen(false)}
        onPreviewDays={handlePreviewDays}
        onResetPreview={() => setPreviewSpecialDays(null)}
      />
    </div>
  );
}

export default App;
