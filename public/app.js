const form = document.getElementById('formulario-producto');
const tablaBody = document.getElementById('tabla-body');
const mensaje = document.getElementById('mensaje');
const contadorProductos = document.getElementById('contador-productos');
const formTitulo = document.getElementById('form-titulo');
const btnSubmit = document.getElementById('btn-submit');
const btnCancelar = document.getElementById('btn-cancelar');

let editandoId = null;

window.addEventListener('DOMContentLoaded', cargarProductos);
form.addEventListener('submit', guardarProducto);
btnCancelar.addEventListener('click', cancelarEdicion);

async function cargarProductos() {
  try {
    const respuesta = await fetch('/api/productos');
    const productos = await leerRespuesta(respuesta);

    renderProductos(productos);
    actualizarContador(productos.length);
  } catch (error) {
    mostrarMensaje(error.message || 'No se pudieron cargar los productos.', 'error');
    renderEstadoVacio('No se pudo cargar el inventario.');
  }
}

function renderProductos(productos) {
  tablaBody.innerHTML = '';

  if (!productos.length) {
    renderEstadoVacio('Todavia no hay productos. Agrega el primero desde el formulario.');
    return;
  }

  productos.forEach((producto) => {
    const fila = document.createElement('tr');
    const stockClass = obtenerClaseStock(producto.stock);
    const categoria = producto.categoria
      ? `<span class="producto-categoria">${escapeHtml(producto.categoria)}</span>`
      : '<span class="producto-categoria">Sin categoria</span>';

    fila.innerHTML = `
      <td><span class="producto-nombre">${escapeHtml(producto.nombre)}</span></td>
      <td>${categoria}</td>
      <td>${formatearPrecio(producto.precio)}</td>
      <td><span class="stock ${stockClass}">${Number(producto.stock)}</span></td>
      <td class="celda-acciones">
        <button type="button" class="accion accion-editar" data-action="editar" data-id="${producto.id}">Editar</button>
        <button type="button" class="accion accion-eliminar" data-action="eliminar" data-id="${producto.id}">Eliminar</button>
      </td>
    `;

    tablaBody.appendChild(fila);
  });
}

tablaBody.addEventListener('click', async (event) => {
  const boton = event.target.closest('button[data-action]');
  if (!boton) return;

  const id = Number(boton.dataset.id);
  const accion = boton.dataset.action;

  if (accion === 'editar') {
    await editarProducto(id);
  }

  if (accion === 'eliminar') {
    await eliminarProducto(id);
  }
});

async function guardarProducto(event) {
  event.preventDefault();
  limpiarMensaje();

  const datos = obtenerDatosFormulario();
  const error = validarDatos(datos);
  if (error) {
    mostrarMensaje(error, 'error');
    return;
  }

  const url = editandoId ? `/api/productos/${editandoId}` : '/api/productos';
  const metodo = editandoId ? 'PUT' : 'POST';

  try {
    btnSubmit.disabled = true;

    const respuesta = await fetch(url, {
      method: metodo,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(datos)
    });

    await leerRespuesta(respuesta);
    mostrarMensaje(editandoId ? 'Producto actualizado correctamente.' : 'Producto agregado correctamente.', 'exito');
    cancelarEdicion();
    await cargarProductos();
  } catch (error) {
    mostrarMensaje(error.message || 'No se pudo guardar el producto.', 'error');
  } finally {
    btnSubmit.disabled = false;
  }
}

async function editarProducto(id) {
  try {
    limpiarMensaje();
    const respuesta = await fetch(`/api/productos/${id}`);
    const producto = await leerRespuesta(respuesta);

    document.getElementById('nombre').value = producto.nombre || '';
    document.getElementById('precio').value = producto.precio ?? '';
    document.getElementById('categoria').value = producto.categoria || '';
    document.getElementById('stock').value = producto.stock ?? 0;

    editandoId = id;
    formTitulo.textContent = 'Editar producto';
    btnSubmit.textContent = 'Actualizar producto';
    btnCancelar.hidden = false;
    document.getElementById('nombre').focus();
  } catch (error) {
    mostrarMensaje(error.message || 'No se pudo cargar el producto para editar.', 'error');
  }
}

async function eliminarProducto(id) {
  const confirmado = window.confirm('¿Eliminar este producto? Esta accion no se puede deshacer.');
  if (!confirmado) return;

  try {
    limpiarMensaje();
    const respuesta = await fetch(`/api/productos/${id}`, { method: 'DELETE' });
    await leerRespuesta(respuesta);

    if (editandoId === id) {
      cancelarEdicion();
    }

    mostrarMensaje('Producto eliminado correctamente.', 'exito');
    await cargarProductos();
  } catch (error) {
    mostrarMensaje(error.message || 'No se pudo eliminar el producto.', 'error');
  }
}

function cancelarEdicion() {
  form.reset();
  editandoId = null;
  formTitulo.textContent = 'Nuevo producto';
  btnSubmit.textContent = 'Guardar producto';
  btnCancelar.hidden = true;
}

function obtenerDatosFormulario() {
  return {
    nombre: document.getElementById('nombre').value.trim(),
    precio: parseFloat(document.getElementById('precio').value),
    categoria: document.getElementById('categoria').value.trim() || null,
    stock: document.getElementById('stock').value === '' ? 0 : parseInt(document.getElementById('stock').value, 10)
  };
}

function validarDatos(datos) {
  if (!datos.nombre) return 'El nombre es obligatorio.';
  if (Number.isNaN(datos.precio) || datos.precio < 0) return 'El precio debe ser un numero mayor o igual a 0.';
  if (Number.isNaN(datos.stock) || datos.stock < 0) return 'El stock debe ser un numero mayor o igual a 0.';
  return '';
}

async function leerRespuesta(respuesta) {
  const contenido = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) {
    throw new Error(contenido.error || 'Ocurrio un error en la solicitud.');
  }
  return contenido;
}

function renderEstadoVacio(texto) {
  tablaBody.innerHTML = `
    <tr>
      <td colspan="5" class="estado-vacio">${escapeHtml(texto)}</td>
    </tr>
  `;
}

function actualizarContador(total) {
  const etiqueta = total === 1 ? 'producto' : 'productos';
  contadorProductos.textContent = `${total} ${etiqueta}`;
}

function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = `mensaje visible ${tipo}`;
}

function limpiarMensaje() {
  mensaje.textContent = '';
  mensaje.className = 'mensaje';
}

function formatearPrecio(valor) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(Number(valor));
}

function obtenerClaseStock(stock) {
  const cantidad = Number(stock);
  if (cantidad <= 0) return 'stock-cero';
  if (cantidad <= 5) return 'stock-bajo';
  return '';
}

function escapeHtml(texto) {
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
