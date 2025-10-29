import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const likedSongsPath = path.join(__dirname, "../data/likedSongs.json");
const allSongsPath = path.join(__dirname, "../data/allSongs.json");

const fetchLikedSongs = (callback) => {
    fs.readFile(likedSongsPath, "utf-8", (err, data) => {
        if (err) {
            callback([]);
            return;
        }
        try {
            const songs = JSON.parse(data);
            callback(Array.isArray(songs) ? songs : []);
        } catch (parseErr) {
            console.log("❌ Error parsing likedSongs.json:", parseErr);
            callback([]);
        }
    });
};

const fetchSongById = (songId, callback) => {
    fs.readFile(allSongsPath, "utf-8", (err, data) => {
        if (err) {
            console.log("❌ Error reading allSongs.json:", err);
            callback(null);
            return;
        }
        try {
            const songs = JSON.parse(data);
            const song = songs.find((s) => s.id === Number(songId));
            callback(song || null);
        } catch (parseErr) {
            console.log("❌ Error parsing allSongs.json:", parseErr);
            callback(null);
        }
    });
};

const saveLikedSongById = (songId) => {
    fetchSongById(songId, (songData) => {
        if (!songData) {
            console.log(`⚠️ Song with ID ${songId} not found in allSongs.json`);
            return;
        }
        fetchLikedSongs((likedSongs) => {
            const exists = likedSongs.some((s) => s.id === songData.id);
            if (exists) {
                console.log("🎵 Song already liked.");
                return;
            }
            likedSongs.push(songData);
            fs.writeFile(likedSongsPath, JSON.stringify(likedSongs, null, 2), (err) => {
                if (err) {
                    console.log("❌ Error saving liked songs:", err);
                } else {
                    console.log(`✅ "${songData.title}" added to liked songs.`);
                }
            });
        });
    });
};

const findLikedSongById = (songId, callback) => {
    fetchLikedSongs((songs) => {
        const song = songs.find((s) => s.id === Number(songId));
        callback(song || null);
    });
};

export { fetchLikedSongs, saveLikedSongById, findLikedSongById };
