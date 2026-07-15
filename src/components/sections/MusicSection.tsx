import { useState } from "react"
import {
  GENRES,
  SHARED_GENRE_TRACKS,
  genreTitle,
  type GenreId,
} from "../../data/genres"
import { getThemeForGenre, themeGlowColor } from "../../data/themes"
import { STREAMING_LINKS } from "../../data/streaming"
import {
  pageContainer,
  sectionY,
  sectionSubheading,
  sectionTitle,
} from "../../layout/patterns"
import { useLanguage } from "../../i18n/useLanguage"
import { Reveal } from "../Reveal"
import { GlowBox } from "../GlowBox"
import MixcloudPlayer from "../genres/MixcloudPlayer"
import TrackList from "../genres/TrackList"
import SpaceCanvas from "../space/SpaceCanvas"

const genreCardClass = (active: boolean, disabled: boolean) =>
  [
    "flex min-h-[5.5rem] w-full items-center justify-center border px-5 py-6 text-center transition-all duration-500 sm:min-h-28",
    disabled
      ? "cursor-not-allowed border-brand-border/50 bg-brand-surface/50 text-brand-muted/60"
      : active
        ? "bg-brand-surface-2 shadow-[0_0_28px_var(--genre-glow)]"
        : "cursor-pointer border-brand-border bg-brand-surface text-brand-text hover:border-[var(--genre-accent)] hover:bg-brand-surface-2 hover:text-[var(--genre-accent)] hover:shadow-[0_0_20px_var(--genre-glow)]",
  ].join(" ")

const GenreModules = () => {
  const { locale, t } = useLanguage()
  const [selectedId, setSelectedId] = useState<GenreId | null>(null)
  const [activeTrackId, setActiveTrackId] = useState(
    SHARED_GENRE_TRACKS[0]?.id ?? "",
  )

  const selectedGenre = selectedId
    ? GENRES.find((genre) => genre.id === selectedId)
    : null

  const activeTrack =
    SHARED_GENRE_TRACKS.find((track) => track.id === activeTrackId) ??
    SHARED_GENRE_TRACKS[0]

  const panelTheme = getThemeForGenre(selectedId)

  const handleSelect = (id: GenreId, hasPlaylist: boolean) => {
    if (!hasPlaylist) return

    if (selectedId === id) {
      setSelectedId(null)
      return
    }

    setSelectedId(id)
    setActiveTrackId(SHARED_GENRE_TRACKS[0]?.id ?? "")
  }

  return (
    <>
      <Reveal className="mb-10 grid grid-cols-2 gap-3 sm:mb-12 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
        {STREAMING_LINKS.map((link) => (
          <GlowBox
            key={link.id}
            as="a"
            sectionId="music"
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="section-link"
          >
            {link.label}
          </GlowBox>
        ))}
      </Reveal>

      <Reveal className="mb-8 text-center">
        <p className={sectionSubheading}>{t("music.genresTitle")}</p>
      </Reveal>

      <Reveal>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {GENRES.map((genre) => {
            const hasPlaylist = genre.feedPath != null
            const active = selectedId === genre.id
            const title = genreTitle(genre, locale)
            const cardTheme = getThemeForGenre(genre.id)

            return (
              <button
                key={genre.id}
                type="button"
                disabled={!hasPlaylist}
                aria-pressed={active}
                aria-label={
                  hasPlaylist
                    ? `${title} — ${t("music.openPlaylist")}`
                    : `${title} — ${t("music.comingSoon")}`
                }
                className={genreCardClass(active, !hasPlaylist)}
                style={
                  {
                    "--genre-accent": cardTheme.accent,
                    "--genre-glow": themeGlowColor(cardTheme),
                    ...(active && hasPlaylist
                      ? {
                          borderColor: cardTheme.accent,
                          color: cardTheme.accent,
                        }
                      : {}),
                  } as React.CSSProperties
                }
                onClick={() => handleSelect(genre.id, hasPlaylist)}
              >
                <span className="text-base font-bold uppercase tracking-[0.16em] sm:text-base sm:tracking-[0.2em]">
                  {title}
                </span>
              </button>
            )
          })}
        </div>
      </Reveal>

      {selectedGenre && activeTrack ? (
        <Reveal className="mt-10 sm:mt-12">
          <div
            className="relative overflow-hidden border transition-[border-color,box-shadow] duration-500"
            style={
              {
                "--genre-accent": panelTheme.accent,
                "--genre-glow": themeGlowColor(panelTheme),
                borderColor: panelTheme.accent,
                boxShadow: `0 0 48px ${themeGlowColor(panelTheme)}`,
              } as React.CSSProperties
            }
          >
            <div className="relative h-52 overflow-hidden sm:h-52 md:h-60">
              <SpaceCanvas theme={panelTheme} />
              <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-brand-bg via-brand-bg/20 to-transparent" />
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-5 text-center sm:px-6">
                <p className="text-[0.65rem] uppercase tracking-[0.18em] text-[var(--genre-accent)] drop-shadow-[0_0_12px_var(--genre-glow)] sm:text-xs sm:tracking-[0.2em]">
                  {t("music.nowPlaying")}
                </p>
                <p className="mt-2 max-w-[16rem] text-sm font-bold uppercase leading-snug tracking-[0.1em] text-brand-text drop-shadow-lg sm:max-w-none sm:text-base sm:tracking-[0.15em]">
                  {genreTitle(selectedGenre, locale)} — {activeTrack.title}
                </p>
              </div>
            </div>

            <div className="relative z-10 border-t border-brand-border/40 bg-brand-bg/55 backdrop-blur-md">
              <TrackList
                tracks={SHARED_GENRE_TRACKS}
                activeTrackId={activeTrack.id}
                onSelect={setActiveTrackId}
                label={t("music.tracklist")}
              />

              <MixcloudPlayer
                key={activeTrack.id}
                feedPath={activeTrack.feedPath}
                title={`${activeTrack.title} — Mixcloud`}
              />
            </div>
          </div>
        </Reveal>
      ) : null}
    </>
  )
}

const MusicSection = () => {
  const { t } = useLanguage()

  return (
    <section id="music" className={`${sectionY} bg-brand-surface`}>
      <div className={`${pageContainer} max-w-5xl`}>
        <Reveal className="mb-10 text-center sm:mb-16">
          <h2 className={sectionTitle}>{t("music.title")}</h2>
          <p className={`${sectionSubheading} mt-4`}>
            {t("music.streamingTitle")}
          </p>
        </Reveal>

        <GenreModules />
      </div>
    </section>
  )
}

export default MusicSection
