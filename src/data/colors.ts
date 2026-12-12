// A small, calm palette. Each topic gets a stable colour from it.
const palette = ['#0b5cad', '#00897b', '#5e4fa2', '#c2571a', '#2e7d4f', '#8a3a6b', '#36506b'];
export function topicColor(name: string) {
  let h = 0;
  for (const ch of name.toLowerCase()) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return palette[h % palette.length];
}
