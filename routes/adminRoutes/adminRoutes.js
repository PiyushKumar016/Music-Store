import express from "express";

const adminRoutes = express.Router();

adminRoutes.get('/', (req, res) => {
    res.send("Admin!! Welcome to the Music Store");
});
export default adminRoutes;