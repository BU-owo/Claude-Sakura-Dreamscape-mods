// Clawd's music player, under his bar: the song sakura-spotify follows, drawn
// in his style. A pixel note in the song's color, the title and artist, and a
// thin progress line that moves along by itself (worked out from the clock at
// each draw, so it needs no redraws to keep up).

import type { Playback, Song, UpNext } from '../types'

export const MUSIC_W = 250
export const MUSIC_H = 26

/** The same six note colors as the bar's notes, one per song tint. */
const TINTS = ['#F08DB4', '#F2A07B', '#B9A2F0', '#7FC8C0', '#F2C46B', '#E58FD0']

const plain = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** `m:ss` for a length in ms. */
export function timeOf(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000))

  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

/** Cuts `text` to `max` characters, with an ellipsis. */
function cut(text: string, max: number): string {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`
}

/** The player's song line and progress, as an SVG document. */
export function musicSvg(song: Song, pb: Playback, nowMs: number, upNext: UpNext | null, width = MUSIC_W): string {
  const tint = TINTS[song.mood % TINTS.length]!
  const isPlaying = song.isPlaying && pb.status === 'playing'
  const length = Math.max(0, song.durationMs)
  const elapsed = Math.min(length, song.progressMs + (isPlaying ? nowMs - song.at : 0))
  const share = length > 0 ? elapsed / length : 0
  const left = Math.max(0, length - elapsed)
  const next = upNext !== null && upNext.forSong === song.id ? upNext.items[0] : undefined
  // Up next shows at the right once the line is long enough; the song gets the rest.
  const showsNext = next !== undefined && width >= 400
  const state = pb.status === 'offline' ? 'offline' : isPlaying ? '' : 'paused'
  // "Up next" takes only the room its words need (at most 38% of the line); the song gets all the rest.
  const nextText =
    next === undefined ? '' : cut(next.title + (next.artist === '' ? '' : ` · ${next.artist}`), Math.max(8, Math.floor((width * 0.38 - 52) / 6.2)))
  const nextW = showsNext ? 52 + Math.ceil(nextText.length * 6.2) : 0
  // The song's side of the line, in pixels: it never reaches "Up next" (clipped there, too, to be sure).
  const leftW = Math.floor(width - (showsNext ? nextW + 20 : 40))
  // Room for letters once the " · " and " (paused)" are counted, at about 6.5px a letter.
  const budget = Math.floor((leftW - 22) / 6.5) - 3 - (state === '' ? 0 : state.length + 3)
  // The whole title and artist where they fit; else the title keeps all it can, the artist what's left.
  const fits = song.title.length + song.artist.length <= budget
  const title = fits ? song.title : cut(song.title, Math.max(10, budget - Math.min(song.artist.length, 12)))
  const artist = fits ? song.artist : cut(song.artist, Math.max(4, budget - title.length))
  const hover =
    `${song.title}${song.artist === '' ? '' : ` — ${song.artist}`}` +
    (length > 0 ? ` · ${timeOf(elapsed)} / ${timeOf(length)}` : '') +
    (next === undefined ? '' : `\nUp next: ${next.title}${next.artist === '' ? '' : ` — ${next.artist}`}`)
  const trackX = 22
  const trackW = width - trackX - 36

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${MUSIC_H}" viewBox="0 0 ${width} ${MUSIC_H}">` +
    '<style>' +
    `.cm-title{font:600 11px -apple-system,system-ui,sans-serif;fill:${tint}}` +
    `.cm-artist{font:500 11px -apple-system,system-ui,sans-serif;fill:#9C8E98}` +
    `.cm-time{font:500 9px -apple-system,system-ui,sans-serif;fill:#9C8E98}` +
    `.cm-fill{transform-box:fill-box;transform-origin:0 50%;transform:scaleX(${share.toFixed(4)})}` +
    (isPlaying && left > 0
      ? `.cm-fill{animation:cm-go ${Math.round(left)}ms linear forwards}` +
        `@keyframes cm-go{from{transform:scaleX(${share.toFixed(4)})}to{transform:scaleX(1)}}` +
        `.cm-note{animation:cm-bob .5s ease-in-out infinite alternate}@keyframes cm-bob{from{transform:translateY(0px)}to{transform:translateY(-1.5px)}}`
      : '') +
    '</style>' +
    `<g opacity="${isPlaying ? 1 : 0.6}"><title>${plain(hover)}</title>` +
    `<rect width="${width}" height="${MUSIC_H}" fill="none" pointer-events="all"/>` +
    // A pixel eighth note.
    `<g class="cm-note"><path fill="${tint}" transform="translate(5 3) scale(2)" d="M2 0h3v1h-2v4h-1zM0 4h2v2h-2z"/></g>` +
    `<clipPath id="cm-left"><rect x="0" y="0" width="${leftW}" height="16"/></clipPath>` +
    `<text x="${trackX}" y="12" clip-path="url(#cm-left)"><tspan class="cm-title">${plain(title)}</tspan>` +
    (artist === '' ? '' : `<tspan class="cm-artist"> · ${plain(artist)}</tspan>`) +
    (state === '' ? '' : `<tspan class="cm-artist"> (${state})</tspan>`) +
    '</text>' +
    (showsNext && next !== undefined
      ? `<text x="${width - 4}" y="12" text-anchor="end" class="cm-artist">Up next: ${plain(nextText)}</text>`
      : '') +
    (length > 0
      ? `<rect x="${trackX}" y="18" width="${trackW}" height="3" rx="1.5" fill="#8A7F88" fill-opacity=".28"/>` +
        `<rect class="cm-fill" x="${trackX}" y="18" width="${trackW}" height="3" rx="1.5" fill="${tint}"/>` +
        `<text x="${width - 4}" y="22" text-anchor="end" class="cm-time">${timeOf(length)}</text>`
      : '') +
    '</g></svg>'
  )
}
