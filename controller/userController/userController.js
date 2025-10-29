import path from 'path';
import express from 'express';
import { fileURLToPath } from 'url';
import { fetchTopSongs, findSongById } from '../../model/topSongs.js';
import playlistModel from '../../model/playlists.js';
import chalk from 'chalk';
import generateNumericId from '../../utility/utility.js';
import { fetchLikedSongs, saveLikedSongById } from '../../model/likedSong.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const getSongs = async (req, res) => {
    const playlists = await new Promise((resolve) => {
        playlistModel.fetchPlaylists((allPlaylists) => {
            resolve(allPlaylists);
        });
    });

    fetchTopSongs((topSongs) => {
        console.log(chalk.cyan("Fetched playlists count:"), playlists.length);
        res.render("user/homePage", {
            title: "SoundWave",
            topSongs,
            playlists
        });
    });
};

const songPlayer = (req, res) => {
    const songId = req.params.songId;
    findSongById(songId, (song) => {
        if (song) {
            res.render("user/musicPlayer", {
                title: song.name,
                song: song,
            });
        } else {
            res.status(404).send("Song not found");
        }
    });

}
const addToPlaylist = (req, res) => {
    console.log(chalk.cyan("data : ", req.body.songId));
    console.log(chalk.cyan("data : ", req.body.playlists));

    const songId = Number(req.body.songId);
    const playlistId = Number(req.body.playlists);
    playlistModel.addSongToPlaylist(playlistId, songId);
    res.redirect('/playlist/' + playlistId);
};

const playlists = (req, res) => {
    playlistModel.setPlaylistImage(() => {
        playlistModel.fetchPlaylists((playlistsData) => {
            res.render("user/playlists", {
                title: "Playlists",
                playlists: playlistsData,
            });
        });
    });
};

const playlistSongs = async (req, res) => {
    const playlistId = req.params.playlistId;

    const playlist = await new Promise((resolve) => {
        playlistModel.findPlaylistById(playlistId, resolve);
    });

    const playlists = await new Promise((resolve) => {
        playlistModel.fetchPlaylists(resolve);
    });

    if (!playlist) {
        return res.render("user/playlistSongs", {
            title: "Playlist Not Found",
            songs: [],
            playlists: playlists,
        });
    }

    const findSongByIdAsync = (songId) =>
        new Promise((resolve) => findSongById(songId, resolve));

    const songs = await Promise.all(playlist.songs.map(findSongByIdAsync));

    console.log(chalk.cyan("Songs in playlist:", songs));

    res.render("user/playlistSongs", {
        title: playlist.name,
        songs,
        playlists,
    });
};
const deletePlaylist = (req , res) =>{
    const playlistId = Number(req.params.playlistId);
    playlistModel.deletePlaylist(playlistId);
    res.redirect('/playlists');
}

const createPlaylist = (req , res) =>{
    const playlistName = req.body.playlistName;
    const playlistDiscription = req.body.playlistDiscription;
    console.log(chalk.cyan("Creating playlist:", playlistName , playlistDiscription));
    const playlist = new playlistModel(playlistName , playlistDiscription);
    playlistModel.savePlaylist(playlist);
    res.redirect('/playlists');
}

const getLikedSongs = async (req, res) => {
    try {
        const playlists = await new Promise((resolve) => {
            playlistModel.fetchPlaylists(resolve);
        });

        fetchLikedSongs((likedSongs) => {
            res.render("user/likedSong", {
                title: "Liked Songs",
                likedSong: likedSongs,
                playlists,
            });
        });
    } catch (err) {
        console.error("❌ Error fetching liked songs:", err);
        res.status(500).send("Internal Server Error");
    }
};

const postLikedSongs = async (req, res) => {
    try {
        const songId = Number(req.params.songId); // ✅ fixed param name
        if (!songId) {
            return res.status(400).send("Invalid song ID");
        }

        await saveLikedSongById(songId); // ✅ no need for Promise wrapper
        res.redirect("/liked");
    } catch (err) {
        console.error("❌ Error saving liked song:", err);
        res.status(500).send("Internal Server Error");
    }
};

export { getSongs, songPlayer, addToPlaylist, playlists, playlistSongs  , deletePlaylist , createPlaylist , getLikedSongs , postLikedSongs};