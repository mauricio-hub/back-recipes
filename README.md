# Recipe Backend

Backend simple para la aplicación de recetas.

## Instalación

```bash
npm install
```

## Configuración

1. Copia `.env.example` a `.env`
2. Agrega tu API key de Spoonacular:

```
SPOON_KEY=tu_api_key_aqui
PORT=3000
```

## Desarrollo local

```bash
npm run dev
```

El servidor correrá en `http://localhost:3000`

## Producción

```bash
npm start
```

## Endpoints

- `GET /` - Health check
- `GET /api/random?number=4` - Obtiene recetas aleatorias
- `GET /api/search?query=pasta&number=4` - Busca recetas

## Deploy

### Render.com (Gratis)

1. Crear cuenta en [Render](https://render.com)
2. New > Web Service
3. Conectar tu repositorio
4. Configurar:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment Variables**: Agregar `SPOON_KEY`

### Railway.app (Gratis)

1. Crear cuenta en [Railway](https://railway.app)
2. New Project > Deploy from GitHub
3. Agregar variable de entorno `SPOON_KEY`
4. Deploy automático

### Render o Railway te darán una URL como:
- `https://tu-app.onrender.com`
- `https://tu-app.up.railway.app`

Usa esa URL en el frontend.

