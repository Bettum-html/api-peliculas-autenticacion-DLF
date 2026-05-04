const express = require('express');
const { sequelize } = require('./modules/db');
const peliculasRouter = require('./routes/ruta-pelicula');
const authRouter = require('./routes/autenticacion');
const { verifyToken } = require('./middleware/autenticacion');

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// RUTA LOGIN (sin token)
app.use('/autenticacion', authRouter);

// RUTAS PROTEGIDAS
app.use('/peliculas', verifyToken, peliculasRouter);

sequelize.sync().then(() => {
  app.listen(3000, () => {
    console.log('Servidor en http://localhost:3000');
  });
});