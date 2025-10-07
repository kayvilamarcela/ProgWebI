const express = require('express');
const app = express();
const port = 3000;

// Middleware de aplicação (executa em todas as rotas)
app.use((req, res, next) => {
  console.log(`➡️  Acesso à rota: ${req.method} ${req.url}`);
  next(); // Continua para a próxima função
});

// Importa as rotas
const usersRouter = require('./routes/users');
const newsRouter = require('./routes/news');
const aboutRouter = require('./routes/about');

// Usa as rotas
app.use('/users', usersRouter);
app.use('/news', newsRouter);
app.use('/about', aboutRouter);

// Página inicial
app.get('/', (req, res) => {
  res.send('<h1>Página inicial</h1>');
});

// Página de cadastro (signup)
app.get('/signup', (req, res) => {
  res.send('<h1>Página de cadastro (signup)</h1>');
});

// Página 404 (rota não encontrada)
app.use((req, res) => {
  res.status(404).send(`
    <h1>Erro 404 - Página não encontrada</h1>
    <p><a href="/">Voltar para o início</a></p>
  `);
});

// Inicia o servidor
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
