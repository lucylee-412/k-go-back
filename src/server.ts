import express from 'express';
import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
const dbPath = path.resolve(__dirname, '../db/melons.sqlite');
const db = new Database(dbPath);

const app = express();
app.use(express.json());

type Melon = {
    id: number;
    username: string;
    follow_date: string;
    motto: string;
    picture: string;
    lemonade_count: number;
};

app.get('/melon/:username', (req, res) => {
    const stmt = db.prepare('SELECT * FROM melons WHERE username = ?');
    const melon = stmt.get(req.params.username);

    if (!melon) return res.status(404).send('User not found');
    res.json(melon);
});

app.get('/melon/:username/picture', (req, res) => {
    const stmt = db.prepare('SELECT picture FROM melons WHERE username = ?');
    const result = stmt.get(req.params.username) as Melon;

    if (!result || !result.picture) {
        return res.status(404).send('Image not found');
    }

    const imagePath = path.resolve(__dirname, result.picture);

    if (!fs.existsSync(imagePath)) {
        return res.status(404).send('Image file missing');
    }

    res.sendFile(imagePath);
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
