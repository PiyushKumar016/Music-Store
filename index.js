import express from "express";
import chalk from "chalk";
import path from "path";
import { fileURLToPath } from "url";

import userRoutes from "./routes/userRoutes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes/adminRoutes.js";

const app = express();
const port = 3333;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Views folder ka path set 
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Static files ka path set
app.use(express.static(path.join(__dirname, "assets")));

app.use(express.urlencoded({ extended: true }));
app.use('/', userRoutes);
app.use('/admin', adminRoutes);

const PORT = 3333;

app.listen(PORT , () => {
    console.log(chalk.bgGreen.italic(`Server is up and running.... on http://localhost:${PORT}`));
})