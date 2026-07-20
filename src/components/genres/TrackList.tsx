import type { GenreTrack } from "../../data/genres"
import { GlowBox } from "../GlowBox"

type TrackListProps = {
  tracks: GenreTrack[]
  activeTrackId: string
  onSelect: (trackId: string) => void
  label: string
}

const TrackList = ({
  tracks,
  activeTrackId,
  onSelect,
  label,
}: TrackListProps) => {
  return (
    <div className="border-b border-brand-border">
      <p className="border-b border-brand-border px-4 py-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-muted sm:px-6">
        {label}
      </p>
      <ol className="divide-y divide-brand-border">
        {tracks.map((track, index) => {
          const active = track.id === activeTrackId

          return (
            <li key={track.id}>
              <GlowBox
                as="button"
                type="button"
                sectionId="music"
                onClick={() => onSelect(track.id)}
                aria-pressed={active}
                className={`flex w-full items-center gap-4 border border-transparent px-4 py-4 text-left sm:px-6 ${
                  active
                    ? "bg-brand-surface-2 text-[var(--genre-accent)]"
                    : "text-brand-text hover:bg-brand-surface-2/60 hover:text-[var(--genre-accent)]"
                }`}
              >
                <span className="w-6 shrink-0 text-xs font-bold tabular-nums text-brand-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold uppercase tracking-[0.12em] sm:text-base">
                  {track.title}
                </span>
              </GlowBox>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export default TrackList
