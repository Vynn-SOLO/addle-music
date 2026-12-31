// Adds one YouTube or YouTube Music link to songs.json. Only the title and channel name are read; no audio is downloaded.
import { readFile, writeFile } from 'node:fs/promises';

export function videoId(link) {
  const text = (link || '').trim();
  if (/^[\w-]{11}$/.test(text)) return text;
  let u;
  try { u = new URL(text); } catch { return null; }
  const host = u.hostname.replace(/^(www|m|music)\./, '');
  let id = null;
  if (host === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
  else if (host === 'youtube.com') id = u.searchParams.get('v') || (u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]{11})/) || [])[1];
  return /^[\w-]{11}$/.test(id || '') ? id : null;
}

export async function add(env, file = 'songs.json', get = fetch) {
  const id = videoId(env.LINK);
  if (!id) throw new Error('That is not a YouTube song link. Copy the link of one song, not a playlist or an album.');
  const songs = JSON.parse(await readFile(file, 'utf8'));
  if (songs.some(s => s.id === id)) return 'Already in your library.';
  const watch = encodeURIComponent('https://www.youtube.com/watch?v=' + id);
  const r = await get(`https://www.youtube.com/oembed?format=json&url=${watch}`);
  if (r.status === 401 || r.status === 403) throw new Error('The owner does not allow this video to play on other sites. Try another upload, such as the official audio.');
  if (!r.ok) throw new Error(`YouTube could not find this video (status ${r.status}).`);
  const info = await r.json();
  const song = {
    id,
    title: (env.TITLE || '').trim() || info.title,
    artist: (env.ARTIST || '').trim() || info.author_name.replace(/ - Topic$/, ''),
  };
  songs.push(song);
  await writeFile(file, JSON.stringify(songs, null, 2) + '\n');
  return `Added ${song.title} by ${song.artist}.`;
}

if (process.argv[1]?.endsWith('add-song.mjs')) {
  try { console.log(await add(process.env)); }
  catch (e) { console.log('::error::' + e.message); process.exit(1); }
}
