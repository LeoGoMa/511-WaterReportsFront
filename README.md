# AguaFix Front

Pagina web para que los ciudadanos reporten fugas de agua. Consume la API de AguaFix publicada
en internet con el dominio de No-IP (repositorio
[511-WaterReportsApi](https://github.com/LeoGoMa/511-WaterReportsApi)).

## Que permite

- Registro e inicio de sesion (`POST /auth/register`, `POST /auth/login`).
- Crear un reporte de fuga con foto (`POST /reports`, multipart). La foto se sube al bucket de
  S3 y la cuadrilla recibe un correo con la foto.
- Ver la lista de reportes con su foto (`GET /reports`).
- Ver la lista de usuarios registrados (`GET /users`).

La sesion se guarda en `localStorage`, asi que sigue abierta al recargar la pagina.

## Stack

- React 19 + TypeScript
- Vite
- CSS propio, sin librerias de UI

## Configuracion

La URL de la API se toma de `VITE_API_URL`. Debe ser el dominio publico de la API, nunca
`localhost`. Copia el ejemplo y pon tu hostname de No-IP:

```bash
cp .env.example .env.local
```

```env
VITE_API_URL=http://aguafix-tu-nombre.ddns.net
```

`.env.local` no se sube a Git.

## Correr

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`. El front corre en tu maquina, pero todas las peticiones van a la
API publicada en el dominio.

Para generar la version de produccion:

```bash
npm run build
npm run preview
```

## Estructura

```
src/
  api.ts                  cliente de la API (fetch) y tipos
  session.ts              sesion en localStorage
  App.tsx                 navegacion entre secciones
  components/
    AuthScreen.tsx        login y registro
    ReportForm.tsx        nuevo reporte con foto y vista previa
    ReportList.tsx        tarjetas de reportes con su foto
    UserList.tsx          usuarios registrados
    SeverityBadge.tsx     etiqueta de severidad
  index.css               estilos
```

## Como se usa

1. Crea una cuenta en "Registrarme" o entra con tu correo y contrasena.
2. En "Nuevo reporte" escribe la direccion, que observas, la severidad y tu telefono.
3. Adjunta una foto de la fuga (maximo 5 MB) y envia el reporte.
4. En "Reportes" ves todas las fugas con su foto y si ya se resolvieron.
5. La cuadrilla recibe un correo con los datos y la foto de cada reporte nuevo.

## Pruebas manuales

•⁠  ⁠Registro de usuario nuevo y login con la cuenta creada.
•⁠  ⁠Login con contrasena incorrecta: muestra "Correo o contrasena incorrectos".
•⁠  ⁠Reporte sin foto: el navegador no deja enviarlo.
•⁠  ⁠Reporte con foto: aparece en la lista con la imagen cargada desde S3.
•⁠  ⁠La sesion sigue abierta al recargar la pagina.
•⁠  ⁠En celular la pagina se ve completa, sin scroll horizontal.
