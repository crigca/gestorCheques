# 📌 Gestor de Cheques

Aplicación web para administrar cheques de manera sencilla y eficiente. Permite registrar, editar, eliminar y visualizar cheques en bandejas de entrada y salida, con un límite máximo de 30 cheques.

🔗 **Demo:** [gestor-cheques.vercel.app](https://gestor-cheques.vercel.app/)

---

## 🚀 Tecnologías

- **Next.js** – Framework de React para aplicaciones web
- **TypeScript** – Tipado seguro y mantenible
- **Prisma ORM** – Acceso a base de datos (SQLite para desarrollo, MySQL/Aurora en producción)
- **Tailwind CSS** – Diseño moderno y responsivo
- **React Hooks** – `useState`, `useEffect` para manejar el estado

---

## 🛠️ Instalación

```bash
git clone https://github.com/crigca/gestor-cheques.git
cd gestor-cheques
npm install
```

---

## ⚙️ Modos de ejecución

| Entorno     | Base de Datos          | Prisma Schema          | Archivo `.env`        |
|-------------|------------------------|------------------------|-----------------------|
| Local       | SQLite (desarrollo)    | `schema.local.prisma`  | `.env.local`          |
| Producción  | Aurora MySQL (AWS)     | `schema.prisma`        | Configurada en Vercel |

### ▶️ Desarrollo local

Asegurate de tener un archivo `.env.local` con:

```env
DATABASE_URL="file:./prisma/dev.db"
```

Luego:

```bash
npm run migrate:local   # genera la base local
npm run generate:local  # genera el cliente Prisma
npm run dev             # levanta el servidor
```

> Prisma Studio disponible con `npm run studio:local`

### 💻 Producción (Vercel + Aurora MySQL)

```bash
npx prisma migrate deploy
```

---

## 📦 Scripts disponibles

| Script              | Descripción                                      |
|---------------------|--------------------------------------------------|
| `dev`               | Servidor de desarrollo                           |
| `build`             | Build de producción                              |
| `start`             | Inicia la app en producción                      |
| `migrate:local`     | Corre migraciones en SQLite local                |
| `generate:local`    | Genera cliente Prisma para SQLite                |
| `studio:local`      | Abre Prisma Studio con la DB local               |

---

## 📌 Funcionalidades

- **📥 Bandeja de Entrada** – Registrar, ver, editar y eliminar cheques recibidos
- **📤 Bandeja de Salida** – Registrar, ver, editar y eliminar cheques emitidos
- **📁 Panel General** – Visualización total de cheques
- **⚠️ Límite de 30 cheques** – Se bloquea el agregado con un modal de advertencia

---

## 📡 API

| Método   | Endpoint            | Descripción                  |
|----------|---------------------|------------------------------|
| `GET`    | `/api/cheques`      | Obtener todos los cheques    |
| `POST`   | `/api/cheques`      | Agregar un nuevo cheque      |
| `GET`    | `/api/cheques/:id`  | Obtener un cheque por ID     |
| `PUT`    | `/api/cheques/:id`  | Editar un cheque existente   |
| `DELETE` | `/api/cheques/:id`  | Eliminar un cheque por ID    |
