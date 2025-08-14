const express = require('express');
const app = express();
const autorRoutes = require('./routes/autorRoutes');
const livroRoutes = require('./routes/livroRoutes');

app.use(express.json());
app.use('/autores', autorRoutes);
app.use('/livros', livroRoutes);

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
