import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import shortid from 'shortid';
import chalk from 'chalk';
import { findSongById } from './topSongs.js';
import generateNumericId from '../utility/utility.js';

export default class playlistModel {
    constructor(name, discription) {
        this.id = generateNumericId();
        this.name = name;
        this.songs = [];
        this.discription = discription || "playlist for my favorite songs";
        this.image = null;
        if (this.songs.length > 0) {
            this.image = findSongById(this.songs[0], (song) => {
                return song.image;
            });
        }
    }

    static savePlaylist(playlist) {
        const __filename = fileURLToPath(import.meta.url);
        const __dirname = path.dirname(__filename);
        const filePath = path.join(__dirname, "../data/playlists.json");

        this.fetchPlaylists((playlists) => {
            playlists.push(playlist);
            fs.writeFile(filePath, JSON.stringify(playlists, null, 2), (err) => {
                if (err) {
                    console.log(chalk.red("Error in saving playlist:", err));
                } else {
                    console.log(chalk.green("Playlist saved successfully"));
                }
            });
        });
    }

    static fetchPlaylists(callback) {
        const __filename = fileURLToPath(import.meta.url);
        const __dirname = path.dirname(__filename);
        const filePath = path.join(__dirname, "../data/playlists.json");

        fs.readFile(filePath, 'utf-8', (err, data) => {
            if (!err && data) {
                try {
                    callback(JSON.parse(data));
                } catch (e) {
                    console.log(chalk.red("Error parsing playlists.json:", e));
                    callback([]);
                }
            } else {
                callback([]);
            }
        });
    }

    static findPlaylistById(playlistId, callback) {
        this.fetchPlaylists((playlists) => {
            const playlist = playlists.find(p => p.id == playlistId);
            callback(playlist);
        });
    }

    static addSongToPlaylist(playlistId, songId) {
        this.fetchPlaylists((playlists) => {
            const playlist = playlists.find(p => p.id == playlistId);
            if (playlist) {
                if (!playlist.songs) playlist.songs = [];
                playlist.songs.push(songId);

                const __filename = fileURLToPath(import.meta.url);
                const __dirname = path.dirname(__filename);
                const filePath = path.join(__dirname, "../data/playlists.json");

                fs.writeFile(filePath, JSON.stringify(playlists, null, 2), (err) => {
                    if (err) {
                        console.log(chalk.red("Error saving updated playlist:", err));
                    } else {
                        console.log(chalk.green(`✅ Song ${songId} added to playlist ${playlistId}`));
                    }
                });
            } else {
                console.log(chalk.yellow(`⚠️ Playlist with ID ${playlistId} not found.`));
            }
        });
    }


    static setPlaylistImage(callback) {
    this.fetchPlaylists(async (playlists) => {
        for (const playlist of playlists) {
            if (playlist.songs.length > 0) {
                await new Promise((resolve) => {
                    findSongById(playlist.songs[0], (song) => {
                        if (song && song.image) {
                            playlist.image = song.image;
                        }
                        resolve();
                    });
                });
            }
        }

        const __filename = fileURLToPath(import.meta.url);
        const __dirname = path.dirname(__filename);
        const filePath = path.join(__dirname, "../data/playlists.json");
        console.log(filePath);

        fs.writeFile(filePath, JSON.stringify(playlists, null, 2), (err) => {
            if (err) {
                console.log(chalk.red("Error updating playlist images:", err));
            } else {
                console.log(chalk.green("Playlist images updated successfully"));
            }

            if (callback) callback();
        });
    });
}



    static deletePlaylist(playlistId) {
        this.fetchPlaylists((playlists) => {
            const updatedPlaylists = playlists.filter(p => p.id != playlistId);
            const __filename = fileURLToPath(import.meta.url);
            const __dirname = path.dirname(__filename);
            const filePath = path.join(__dirname, "../data/playlists.json");
            fs.writeFile(filePath, JSON.stringify(updatedPlaylists, null, 2), (err) => {
                if (err) {
                    console.log(chalk.red("Error deleting playlist:", err));
                } else {
                    console.log(chalk.green(`Playlist with ID ${playlistId} deleted successfully`));
                }
            });
        });
    }
}
