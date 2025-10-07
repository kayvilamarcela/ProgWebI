const express = require('express');
const router = express.Router();

// Middleware específico da rota /news
router.use((req, res, next) => {
  console.log('🧩 Acessando rota /news');
  next();
});

router.get('/', (req, res) => {
  res.send('<h1>Página: news</h1>');
});

module.exports = router;

