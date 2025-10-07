const express = require('express');
const router = express.Router();

// Middleware específico da rota /about
router.use((req, res, next) => {
  console.log('🧩 Acessando rota /about');
  next();
});

router.get('/', (req, res) => {
  res.send('<h1>Página: about</h1>');
});

module.exports = router;
