// Vidéos des matchs. Les fichiers restent chez YouTube, Google Drive, Twitch ou Streamable : le site garde leur lien et les lit dans sa page.
import { matches, watched } from './store.js';

// « 754 », « 754s », « 12m34s » ou « 1h2m3s » → secondes
function seconds(t) {
  const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/.exec(t || '');
  return m ? (Number(m[1]) || 0) * 3600 + (Number(m[2]) || 0) * 60 + (Number(m[3]) || 0) : 0;
}

// Lien collé → { name, src, thumb, at, tall }. src manque si le site ne sait pas le lire : le lien s'ouvre alors dans un autre onglet. null : ce n'est pas un lien.
export function readLink(text) {
  let u;
  const t = String(text || '').trim();
  if (!/^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/|$|\?)/i.test(t)) return null;
  try { u = new URL(/^https?:/i.test(t) ? t.replace(/^http:/i, 'https:') : `https://${t}`); } catch { return null; }
  const host = u.hostname.replace(/^(www|m)\./, '');
  const path = u.pathname.split('/').filter(Boolean);
  const q = u.searchParams;
  const at = seconds(q.get('t') || q.get('start') || /[#&]t=(\w+)/.exec(u.hash)?.[1]);
  const id = (v) => (/^[\w-]+$/.test(v || '') ? v : '');
  const other = { url: u.href, name: host, at: 0 };
  if (host === 'youtu.be' || host === 'youtube.com') {
    const v = id(host === 'youtu.be' ? path[0] : ['shorts', 'live', 'embed'].includes(path[0]) ? path[1] : q.get('v'));
    return v.length === 11 ? { ...other, name: 'YouTube', at, tall: path[0] === 'shorts', thumb: `https://i.ytimg.com/vi/${v}/hqdefault.jpg`, src: `https://www.youtube-nocookie.com/embed/${v}?autoplay=1&playsinline=1&rel=0${at ? `&start=${at}` : ''}` } : other;
  }
  if (host === 'drive.google.com') {
    const v = id(path[0] === 'file' ? path[2] : q.get('id'));
    const key = id(q.get('resourcekey'));
    return v ? { ...other, name: 'Google Drive', src: `https://drive.google.com/file/d/${v}/preview${key ? `?resourcekey=${key}` : ''}` } : other;
  }
  if (host === 'twitch.tv' && path[0] === 'videos' && id(path[1])) return { ...other, name: 'Twitch', at, src: `https://player.twitch.tv/?video=v${id(path[1])}&parent=${location.hostname}&autoplay=true${at ? `&time=${at}s` : ''}` };
  const clip = host === 'clips.twitch.tv' ? id(path[0]) : host === 'twitch.tv' && path[1] === 'clip' ? id(path[2]) : '';
  if (clip) return { ...other, name: 'Twitch', src: `https://clips.twitch.tv/embed?clip=${clip}&parent=${location.hostname}&autoplay=true` };
  if (host === 'streamable.com' && id(path.at(-1))) return { ...other, name: 'Streamable', src: `https://streamable.com/e/${id(path.at(-1))}?autoplay=1` };
  return other;
}

// Vidéos d'un match : [{ id, url, name, game }] ; game : rang de la partie, ou null pour tout le match
export function videosOf(m) {
  if (m.videos) return m.videos;
  // Liens enregistrés avec l'app 1.4.0 : un pour le match, ou un par partie
  return [m.vod && { id: 'match', url: m.vod, game: null }, ...(m.games || []).map((g, i) => g.vod && { id: `partie${i + 1}`, url: g.vod, game: m.games.length > 1 ? i : null })].filter(Boolean);
}

// Toutes celles du club, les plus récentes d'abord. Sans équipe choisie, celles des matchs observés aussi.
export const allVideos = (teamId) => [...matches(teamId), ...(teamId ? [] : watched())].sort((a, b) => (b.at || 0) - (a.at || 0)).flatMap((m) => videosOf(m).map((v) => ({ m, v })));
