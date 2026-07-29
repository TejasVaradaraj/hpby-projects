import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import 'dotenv/config';
import generateShortCode from './Shortfunc.js';
import Url from './DBSchema.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;
const frontendDir = path.join(__dirname, '../frontend');

app.use(express.json());
app.use(express.static(frontendDir));

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MONGODB Connected Successfully!');
  })
  .catch((err) => {
    console.error('DB connection failed!\n', err);
  });

app.post('/', async (req, res) => {
  try {
    const { url } = req.body;

    if (!url || typeof url !== 'string') {
      return res.status(400).json({ error: 'Please provide a valid url field.' });
    }

    const shortCode = generateShortCode();
    const newUrl = await Url.create({
      shortCode,
      original_url: url,
    });

    return res.status(201).json({
      shortCode: newUrl.shortCode,
      shortUrl: `http://localhost:${port}/${newUrl.shortCode}`,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

app.get('/:shortCode', async (req, res) => {
  try {
    const { shortCode } = req.params;
    const urlDoc = await Url.findOne({ shortCode });

    if (!urlDoc) {
      return res.status(404).json({ error: 'No shortCode found!' });
    }

    return res.redirect(urlDoc.original_url);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error!' });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
