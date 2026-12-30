// Writes official/videos.js from the channel's public YouTube feeds. Keeps the old list if YouTube does not answer.
import { readFile, writeFile } from "node:fs/promises";
const ID = "RlL8cKb6x4Xt4bAKT1fM7Q", OUT = process.env.OUT || "official/videos.js", BASE = process.env.FEED || "https://www.youtube.com/feeds/videos.xml";
const dec = s => s.replace(/&(lt|gt|quot|apos|amp|#39);/g, (_, e) => ({ lt: "<", gt: ">", quot: '"', apos: "'", "#39": "'", amp: "&" })[e]);
const clean = s => { const t = dec(s).trim(); return t.replace(/(\s*#[\p{L}_][\p{L}\p{N}_]*)+\s*$/u, "").trim() || t; }; // drops trailing hashtags only
const parse = xml => [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
  id: e.match(/<yt:videoId>([\w-]{11})</)?.[1], title: clean(e.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ""),
  at: e.match(/<published>([^<]+)</)?.[1], short: e.includes("youtube.com/shorts/") })).filter(v => v.id && v.at).sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
async function feed(q) {
  for (let i = 0; i < 4; i++) { // the endpoint sometimes answers 404 for a moment
    try { const r = await fetch(`${BASE}?${q}`, { signal: AbortSignal.timeout(15000) }); if (r.ok) { const v = parse(await r.text()); if (v.length) return v; } } catch {}
    await new Promise(f => setTimeout(f, (process.env.WAIT ?? 15000) * (i + 1)));
  }
  return [];
}
const old = JSON.parse((await readFile(OUT, "utf8").catch(() => "")).match(/=\s*(\{[\s\S]*\});/)?.[1] ?? '{"shorts":[]}');
let shorts = await feed("playlist_id=UUSH" + ID);
if (!shorts.length) shorts = (await feed("channel_id=UC" + ID)).filter(v => v.short);
const pick = ({ id, title, at }) => ({ id, title, at: new Date(at).toISOString().slice(0, 19) + "Z" });
const next = { shorts: shorts.length ? shorts.slice(0, 5).map(pick) : old.shorts };
if (JSON.stringify(next) === JSON.stringify(old)) console.log("no change");
else { await writeFile(OUT, "/* Written by tools/update-videos.mjs */\nwindow.KATO_VIDEOS = " + JSON.stringify(next, null, 2) + ";\n"); console.log("updated:", next.shorts[0]?.title); }
// He posts most days: silence from YouTube plus a list older than 4 days means something is broken, so fail loudly.
if (!shorts.length) { console.log("::warning::YouTube feeds did not answer; kept the old list"); if (Date.now() - Date.parse(old.shorts[0]?.at ?? 0) > 4 * 864e5) process.exitCode = 1; }
