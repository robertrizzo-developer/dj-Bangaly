import type { Locale } from "../i18n/translations"

export type GenreId = "genre-1" | "genre-2" | "genre-3" | "genre-4"

export type GenreTrack = {
  id: string
  title: string
  feedPath: string
}

/** Shared tracklist shown for every genre (preview / playlist UI). */
export const SHARED_GENRE_TRACKS: GenreTrack[] = [
  {
    id: "silence",
    title: "Silence",
    feedPath: "/mediumBrown666/silence/",
  },
  {
    id: "the-walk",
    title: "The Walk",
    feedPath: "/mediumBrown666/the-walk/",
  },
  {
    id: "kolaco",
    title: "Kolaco",
    feedPath: "/mediumBrown666/kolaco/",
  },
  {
    id: "purple-eyes",
    title: "Purple Eyes",
    feedPath: "/mediumBrown666/purple-eyes/",
  },
]

export type Genre = {
  id: GenreId
  /** Non-null means the genre module is active. */
  feedPath: string | null
  title: { sv: string; en: string }
}

export const GENRES: Genre[] = [
  {
    id: "genre-1",
    feedPath: "/mediumBrown666/silence/",
    title: { sv: "IDM", en: "IDM" },
  },
  {
    id: "genre-2",
    feedPath: "/mediumBrown666/the-walk/",
    title: { sv: "Drum & Base", en: "Drum & Base" },
  },
  {
    id: "genre-3",
    feedPath: "/mediumBrown666/kolaco/",
    title: { sv: "Dubstep", en: "Dubstep" },
  },
  {
    id: "genre-4",
    feedPath: "/mediumBrown666/purple-eyes/",
    title: { sv: "Techno", en: "Techno" },
  },
]

export function genreTitle(genre: Genre, locale: Locale): string {
  return genre.title[locale]
}

export function getGenreById(id: GenreId): Genre | undefined {
  return GENRES.find((genre) => genre.id === id)
}
