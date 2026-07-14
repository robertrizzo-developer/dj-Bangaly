/**
 * Mixcloud embed URL builder.
 *
 * Mini player fits our custom track list UI. Mixcloud's iframe may still log
 * devtools warnings (404 wordmark SVG, unused preload hints) — those come from
 * their widget, not this app, and do not block playback.
 */
const MIXCLOUD_WIDGET_BASE = "https://player-widget.mixcloud.com/"

export function getMixcloudEmbedUrl(feedPath: string): string {
  const params = new URLSearchParams({
    feed: feedPath,
    mini: "1",
    hide_cover: "1",
    hide_artwork: "1",
  })
  return `${MIXCLOUD_WIDGET_BASE}?${params.toString()}`
}
