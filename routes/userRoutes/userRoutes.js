import express from "express";


import { getSongs , songPlayer , addToPlaylist , playlists , playlistSongs , deletePlaylist , createPlaylist , getLikedSongs , postLikedSongs} from "../../controller/userController/userController.js";

const userRoutes = express.Router();

userRoutes.get('/', getSongs);
userRoutes.get('/music/:songId', songPlayer);
userRoutes.post('/add-to-playlist' , addToPlaylist);
userRoutes.get('/playlists' , playlists);
userRoutes.get('/playlist/:playlistId' , playlistSongs);
userRoutes.post('/playlist/delete/:playlistId' , deletePlaylist);
userRoutes.post('/playlist/create' , createPlaylist);
userRoutes.get('/liked' , getLikedSongs);
userRoutes.use('/like/:songId' , postLikedSongs);
export default userRoutes;