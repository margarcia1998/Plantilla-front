# 🚀 Plantilla Frontend — Censys

Plantilla base para proyectos frontend React de la organización Censys.

## Stack Tecnológico

| Tecnología | Versión | Rol |
|---|---|---|
| React | 18.2 | UI Library |
| Vite | 4.4.5 | Build tool / Dev server |
| React Router DOM | 6.26.1 | Enrutamiento |
| NextUI | 2.2.4 | Componentes UI |
| Tailwind CSS | 3.3.5 | Estilos utilitarios |
| Axios | 1.7.7 | Cliente HTTP |
| qs | 6.13.0 | Serialización de query strings |
| Framer Motion | 11.5.6 | Animaciones |
| FontAwesome | 6.4.2 | Iconografía |
| crypto-js | 4.2.0 | Utilitarios criptográficos |
| moment | 2.30.1 | Manejo de fechas |
| sweetalert2 | 11.13.2 | Alertas/modales |
| ESLint | 8.45.0 | Linting |

## Requisitos Previos

- Node.js >= 20.x
- npm >= 9.x

## Inicio Rápido

### 1. Clonar y configurar variables de entorno

```bash
git clone <url-del-repositorio>
cd <nombre-del-proyecto>
cp .env.example .env
```

Editar `.env` y completar los valores reales.

### 2. Instalar dependencias

```bash
npm install
```

### 3. Ejecutar en modo desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## Scripts Disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo con HMR |
| `npm run build` | Build de producción (output en `dist/`) |
| `npm run preview` | Preview del build de producción |
| `npm run lint` | Análisis estático con ESLint |

## Estructura del Proyecto

```
plantilla-front/
├── public/
│   └── assets/
│       └── placeholder-logo.svg    ← Reemplazar con logo del proyecto
├── src/
│   ├── components/
│   │   ├── contexts/
│   │   │   ├── AuthContext.jsx     ← Autenticación OAuth2 + JWT
│   │   │   └── UsersContext.jsx    ← CRUD genérico de entidades
│   │   ├── routes/
│   │   │   └── PrivateRoute.jsx    ← Guard de rutas autenticadas
│   │   ├── Iconos/                 ← Iconos SVG reutilizables
│   │   ├── Header.jsx
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── Home.jsx                ← Página de inicio
│   ├── services/
│   │   └── axiosInstance.js        ← Cliente HTTP con interceptors
│   ├── App.jsx                     ← Rutas raíz
│   ├── main.jsx
│   ├── index.css                   ← Tailwind + fuente Poppins
│   └── App.css
├── .env.example                    ← Template de variables de entorno
├── .gitlab-ci.yml                  ← Pipeline CI/CD parametrizado
├── Dockerfile
├── nginx.conf
├── tailwind.config.js
└── vite.config.js
```

## Guía de Personalización

### Adaptar al nuevo proyecto

1. **Nombre del proyecto** en `package.json` → campo `name`
2. **Título de la app** en `index.html` → tag `<title>`
3. **Logo** → reemplazar `public/assets/placeholder-logo.svg` con el logo real
4. **Navbar** → editar el array `menuItems` en `src/components/Navbar.jsx`
5. **Rutas** → agregar rutas en `src/App.jsx`
6. **Endpoints** → en `src/components/contexts/UsersContext.jsx` reemplazar `/api/[ENTIDAD]/` por los endpoints reales

### Contexto de Autenticación (`AuthContext`)

Provee:
- `state.authorized` — boolean, si el usuario está logueado
- `state.accessToken` — JWT token almacenado en localStorage
- `loginBO(email, password)` — login con credenciales de usuario
- `obtenerToken()` — obtiene token de cliente (client_credentials)
- `logout()` — limpia sesión

### Contexto de Entidades (`UsersContext`)

Provee CRUD genérico. **Requiere adaptación**:

```jsx
// En UsersContext.jsx, reemplazar '[ENTIDAD]' por el recurso real:
// Ejemplo: '/api/[ENTIDAD]/Recuperar' → '/api/Clientes/Recuperar'
```

Funciones disponibles:
- `fetchEntidades(params)` — GET lista
- `crearEntidad(params)` — POST nuevo registro
- `actualizarEntidad(params)` — PUT actualizar registro
- `eliminarEntidad(params)` — DELETE eliminar registro

### Rutas Protegidas

```jsx
import PrivateRoute from './components/routes/PrivateRoute';

<Route path="/admin" element={
  <PrivateRoute>
    <MiComponenteAdmin />
  </PrivateRoute>
} />
```

## CI/CD con GitLab

### Configuración del Pipeline

**Paso 1 — Configurar el runner tag:**

Editar `.gitlab-ci.yml` y reemplazar `CAMBIAR-POR-TU-RUNNER-TAG` por el tag del runner de GitLab de tu proyecto.

**Paso 2 — Configurar variables en GitLab:**

Ir a: `Proyecto > Settings > CI/CD > Variables`

| Variable | Descripción | Enmascarar |
|---|---|---|
| `DEPLOY_USER` | Usuario para clonar repo | No |
| `DEPLOY_TOKEN` | Token de acceso GitLab | Sí |
| `VITE_API_BASE_URL` | URL base de la API | No |
| `VITE_API_CLIENT_ID` | Client ID OAuth2 | No |
| `VITE_API_CLIENT_SECRET` | Client Secret OAuth2 | **Sí** |
| `CI_REGISTRY_USER` | Usuario del registry Docker | No |
| `CI_REGISTRY_PASSWORD` | Password del registry Docker | **Sí** |
| `REGISTRY_HOST` | Host:puerto del registry | No |
| `REGISTRY_PROJECT_PATH` | Path de la imagen Docker | No |
| `SSH_USER` | Usuario SSH deploy server | No |
| `SSH_PASSWORD` | Password SSH deploy server | **Sí** |
| `SSH_HOST` | Host del servidor de deploy | No |
| `SSH_PORT` | Puerto SSH (default: 22) | No |

**Branches que activan el pipeline:**
- `develop` → deploy a entorno de desarrollo
- `testing` → deploy a entorno de testing
- `main` → solo crea tag

## Variables de Entorno

| Variable | Descripción | Requerida |
|---|---|---|
| `VITE_API_BASE_URL` | URL base del backend | ✅ |
| `VITE_API_CLIENT_ID` | Client ID para OAuth2 | ✅ |
| `VITE_API_CLIENT_SECRET` | Client Secret para OAuth2 | ✅ |

> Las variables `VITE_*` son expuestas al cliente por Vite. No incluir información que no deba estar en el browser.

## Seguridad

- ✅ `.env` excluido del repositorio vía `.gitignore`
- ✅ Credenciales nunca hardcodeadas en código fuente
- ✅ Secrets marcados como "Masked" en GitLab CI/CD
- ✅ Tokens JWT almacenados en localStorage (considerar migrar a httpOnly cookies según requisitos del proyecto)

## Convenciones del Proyecto

- **Componentes**: PascalCase (`MiComponente.jsx`)
- **Servicios/Utilidades**: camelCase (`axiosInstance.js`)
- **CSS**: clases Tailwind utilitarias; fuente global `font-poppins`
- **Dark mode**: activado por clase `.dark` (configurado en NextUI + Tailwind)

## Contribuir

1. Crear branch desde `develop`: `git checkout -b feature/nombre-feature`
2. Desarrollar y asegurar que pasa lint: `npm run lint`
3. Asegurar que el build es exitoso: `npm run build`
4. Abrir Merge Request hacia `develop`

---

*Generado por el equipo de arquitectura frontend — Censys*
