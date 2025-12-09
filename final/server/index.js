// final/server/index.js
import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

const DATA_FILE = path.join(__dirname, 'data', 'destinations.json');

app.use(cors());
app.use(express.json());

// read JSON
async function readDestinations() {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    if (err.code === 'ENOENT') {
      await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
      await fs.writeFile(DATA_FILE, '[]', 'utf-8');
      return [];
    }
    throw err;
  }
}

// write JSON
async function writeDestinations(list) {
  await fs.writeFile(DATA_FILE, JSON.stringify(list, null, 2), 'utf-8');
}

// GET /api/destinations
app.get('/api/destinations', async (req, res) => {
  try {
    const list = await readDestinations();
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load destinations' });
  }
});

// POST /api/destinations
app.post('/api/destinations', async (req, res) => {
  try {
    const { name, country, type, imageUrl, reason, season } = req.body;
    const errors = {};

    if (!name || !name.trim()) errors.name = 'Destination name is required';
    if (!country || !country.trim()) errors.country = 'Country is required';
    if (!imageUrl || !imageUrl.startsWith('http')) {
      errors.imageUrl = 'Image URL must start with http/https';
    }
    if (!reason || reason.length < 10) {
      errors.reason = 'Please write at least 10 characters';
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ error: 'Validation failed', details: errors });
    }

    const list = await readDestinations();
    const newId = list.length > 0 ? Math.max(...list.map(d => d.id)) + 1 : 1;

    const newDestination = {
      id: newId,
      name: name.trim(),
      country: country.trim(),
      type,
      imageUrl,
      reason,
      season
    };

    list.push(newDestination);
    await writeDestinations(list);
    res.status(201).json(newDestination);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add destination' });
  }
});

// DELETE /api/destinations/:id
app.delete('/api/destinations/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ error: 'Invalid id' });
    }

    const list = await readDestinations();
    const newList = list.filter(d => d.id !== id);

    if (newList.length === list.length) {
      return res.status(404).json({ error: 'Destination not found' });
    }

    await writeDestinations(newList);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete destination' });
  }
});

// Static file (later hosted React build)
const publicDir = path.join(__dirname, 'public');
app.use(express.static(publicDir));

// Leave all paths except /api to React
app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) return res.status(404).end();
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});