const db = require('../config/db');

const productoModel = {
  getAll: (callback) => {
    db.all('SELECT * FROM productos ORDER BY id DESC', [], (err, rows) => {
      callback(err, rows);
    });
  },

  getById: (id, callback) => {
    db.get('SELECT * FROM productos WHERE id = ?', [id], (err, row) => {
      callback(err, row);
    });
  },

  create: (nombre, precio, categoria, stock, callback) => {
    db.run(
      'INSERT INTO productos (nombre, precio, categoria, stock) VALUES (?, ?, ?, ?)',
      [nombre, precio, categoria, stock],
      function (err) {
        callback(err, { id: this.lastID, nombre, precio, categoria, stock });
      }
    );
  },

  update: (id, nombre, precio, categoria, stock, callback) => {
    db.run(
      'UPDATE productos SET nombre = ?, precio = ?, categoria = ?, stock = ? WHERE id = ?',
      [nombre, precio, categoria, stock, id],
      function (err) {
        callback(err, { changes: this.changes });
      }
    );
  },

  delete: (id, callback) => {
    db.run('DELETE FROM productos WHERE id = ?', [id], function (err) {
      callback(err, { changes: this.changes });
    });
  }
};

module.exports = productoModel;
