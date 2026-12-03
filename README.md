# Inventario de productos

Aplicación full-stack sencilla para gestionar productos (CRUD) con Node.js, Express, SQLite y un frontend en HTML, CSS y JavaScript.

## Funcionalidades

- Listar productos
- Crear productos
- Editar productos
- Eliminar productos
- Persistencia en base de datos SQLite

## Tecnologías

- **Backend:** Node.js, Express
- **Base de datos:** SQLite
- **Frontend:** HTML, CSS, JavaScript vanilla

## Estructura del proyecto

```text
mi-servidor/
├── config/         # Conexión a la base de datos
├── controllers/    # Lógica de cada endpoint
├── models/         # Consultas a la base de datos
├── routes/         # Rutas de la API
├── public/         # Frontend (HTML, CSS, JS)
├── app.js          # Configuración de Express
├── server.js       # Punto de entrada
└── package.json
```

## Requisitos

- Node.js 18+ (recomendado)
- npm

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start
```

La aplicación estará disponible en:

```text
http://localhost:3000
```

## API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/productos` | Obtener todos los productos |
| GET | `/api/productos/:id` | Obtener un producto por ID |
| POST | `/api/productos` | Crear un producto |
| PUT | `/api/productos/:id` | Actualizar un producto |
| DELETE | `/api/productos/:id` | Eliminar un producto |

### Ejemplo de cuerpo para POST/PUT

```json
{
  "nombre": "Teclado mecanico",
  "precio": 89.99,
  "categoria": "Perifericos",
  "stock": 15
}
```

## Despliegue

El repo incluye `render.yaml` para desplegarlo en Render.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/AndreyGarciaGarcia/inventario-productos)

> Nota: en el plan gratuito de Render, SQLite se reinicia si el servicio se redeploya o entra en suspensión. Para una demo persistente haría falta disco persistente o una base de datos externa.

## Notas

- La base de datos se crea automáticamente al iniciar el servidor (`productos_limpio.db`).
- Este proyecto está pensado como portfolio/demo. Para producción real haría falta añadir autenticación, validación más estricta, tests, variables de entorno y despliegue.
