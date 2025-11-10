const express = require('express');
const { scanLatestByRover, scanBySolAndCamera } = require('./scan');

module.exports = function routes(cfg) {
  const r = express.Router();

  // GET /api/curiosity/latest  (NASA-like shape)
  r.get('/:rover/latest', async (req, res) => {
    try {
      const photos = await scanLatestByRover(cfg, req.params.rover);
      res.json({ latest_photos: photos });
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  });

  // GET /api/curiosity/photos?camera=Mastcam&sol=2
  r.get('/:rover/photos', async (req, res) => {
    try {
      const { camera, sol } = req.query;
      const photos = await scanBySolAndCamera(cfg, req.params.rover, camera, sol);
      res.json({ photos });
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  });

  return r;
};
