const productoModel = require('../models/productoModel');

const productoController = {
  listarTodos: (req, res) => {
    productoModel.getAll((err, productos) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(productos);
    });
  },

  obtenerPorId: (req, res) => {
    const id = parseInt(req.params.id);
    productoModel.getById(id, (err, producto) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
      res.json(producto);
    });
  },

  crear: (req, res) => {
    const { nombre, precio, categoria, stock } = req.body;

    if (!nombre || !precio) {
      return res.status(400).json({ error: 'Faltan campos obligatorios: nombre y precio' });
    }

    productoModel.create(
      nombre,
      parseFloat(precio),
      categoria || null,
      parseInt(stock) || 0,
      (err, resultado) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({
          mensaje: 'Producto creado exitosamente',
          producto: resultado
        });
      }
    );
  },

  actualizar: (req, res) => {
    const id = parseInt(req.params.id);
    const { nombre, precio, categoria, stock } = req.body;

    productoModel.getById(id, (err, productoExistente) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!productoExistente) return res.status(404).json({ error: 'Producto no encontrado' });

      const nombreFinal = nombre !== undefined ? nombre : productoExistente.nombre;
      const precioFinal = precio !== undefined ? parseFloat(precio) : productoExistente.precio;
      const categoriaFinal = categoria !== undefined ? categoria : productoExistente.categoria;
      const stockFinal = stock !== undefined ? parseInt(stock) : productoExistente.stock;

      productoModel.update(id, nombreFinal, precioFinal, categoriaFinal, stockFinal, (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({
          mensaje: 'Producto actualizado exitosamente',
          producto: { id, nombre: nombreFinal, precio: precioFinal, categoria: categoriaFinal, stock: stockFinal }
        });
      });
    });
  },

  eliminar: (req, res) => {
    const id = parseInt(req.params.id);
    productoModel.delete(id, (err, resultado) => {
      if (err) return res.status(500).json({ error: err.message });
      if (resultado.changes === 0) return res.status(404).json({ error: 'Producto no encontrado' });
      res.json({ mensaje: 'Producto eliminado exitosamente' });
    });
  }
};

module.exports = productoController;
