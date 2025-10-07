const express = require('express');
const router = express.Router();

// Middleware específico da rota /users
router.use((req, res, next) => {
  console.log('🧩 Acessando rota /users');
  next();
});

// Rota principal de /users
router.get('/', (req, res) => {
  res.send('<h1>Página: users</h1>');
});

// Rota dinâmica: /users/:userid
router.get('/:userid', (req, res) => {
  const userId = req.params.userid;

  // Se o userid não for informado, redireciona
  if (!userId) {
    return res.redirect('/signup');
  }

  res.send(`<h1>Bem-vindo, usuário ${userId}!</h1>`);
});

module.exports = router;
