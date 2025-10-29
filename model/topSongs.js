import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const fetchTopSongs = (callback) => {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const filePath = path.join(__dirname, "../data/topSongs.json");

    fs.readFile(filePath, 'utf-8', (err, data) => {
        if (!err) {
            callback(JSON.parse(data));
        } else {
            callback([]);
        }
    });
}

const findSongById = (songId, callback) => {
    fetchTopSongs((songs) => {
        const numericSongId = Number(songId);
        const song = songs.find(s => s.id === numericSongId);
        callback(song);
    });
}

export { fetchTopSongs , findSongById};