# Addle Music

A music player with ten free songs, plus any YouTube song you add by link. YouTube songs play in YouTube's own player. The workflow saves the link, title and artist only; it does not download audio.

## Set it up once

1. On GitHub, create a new **public** repository named `addle-music`.
2. Choose **uploading an existing file**, then drag in everything from inside this folder. Commit to `main`.
3. Check that `.github/workflows/addle-music.yml` is in the repository. If your computer hid that folder, choose **Add file > Create new file**, type `.github/workflows/addle-music.yml` as the name, and paste the file's contents.
4. Open **Settings > Pages** and set **Source** to **GitHub Actions**.
5. Open **Actions > Addle Music > Run workflow** and run it with the link left empty.

Your player is then at `https://YOUR-USERNAME.github.io/addle-music/`.

## Add a song

1. Copy the song's link from YouTube Music.
2. In your player, open **Library > Add a song** (or **Actions > Addle Music** on GitHub).
3. Choose **Run workflow**, paste the link and run it. Refresh the player when the run has finished.

If a run fails, open it to read the reason. To remove a song, delete its entry from `songs.json` on GitHub.

## Good to know

- The site and the song list are public. Do not put music files you bought in this repository.
- The video has to stay visible while a YouTube song plays, and ads may appear.
- Some owners block their videos on other sites. Try another official upload of the same song.

## Licences of the included songs

Sunny Rasta by Alexander Nakarada is CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/); its volume was adjusted. Walk That Dog by the U.S. Army Blues is public domain. The others are listed as CC0 1.0 by https://github.com/SoundSafari/CC0-1.0-Music.
