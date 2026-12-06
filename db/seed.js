import db from "#db/client";

import { createPlaylist } from "#db/queries/playlists";
import { createPlaylistTrack } from "#db/queries/playlists_tracks";
import { createTrack } from "#db/queries/tracks";
import { createUser } from "#db/queries/users";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const users = [
    await createUser("user1", "password1"),
    await createUser("user2", "password2"),
  ];

  const tracks = [];
  for (let i = 1; i <= 20; i++) {
    const track = await createTrack("Track " + i, i * 50000);
    tracks.push(track);
  }

  for (let i = 0; i < 20; i++) {
    const user = users[i % users.length];
    const playlist = await createPlaylist(
      "Playlist " + (i + 1),
      "lorem ipsum playlist description",
      user.id,
    );

    const playlistTracks = tracks.slice(i * 5, i * 5 + 5);
    for (const track of playlistTracks) {
      await createPlaylistTrack(playlist.id, track.id);
    }
  }
}
