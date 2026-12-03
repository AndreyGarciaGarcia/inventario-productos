const app = require('./app');
const db = require('./config/db');

const PUERTO = process.env.PORT || process.env.PUERTO || 3000;

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS productos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      precio REAL NOT NULL,
      categoria TEXT,
      stock INTEGER DEFAULT 0
    )
  `, (err) => {
    if (err) {
      console.error('Error creando tabla:', err.message);
      process.exit(1);
    }
    console.log('Tabla productos lista');
    app.listen(PUERTO, () => {
      console.log('Servidor corriendo en http://localhost:' + PUERTO);
    });
  });
});
