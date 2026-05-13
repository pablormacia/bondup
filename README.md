# Bondup 🚀

Mini aplicación mobile desarrollada con React Native y Expo para organizar planes entre amigos.

El proyecto fue creado como demo práctica para un workshop sobre desarrollo de aplicaciones mobile modernas utilizando Expo Router, SQLite y APIs nativas.

---

# ✨ Features

- Crear planes
- Persistencia local con SQLite
- Navegación con Expo Router
- Captura de imágenes desde galería
- Ubicación opcional del usuario
- Vista detalle de cada plan
- Integración con mapas
- Componentización de UI
- TypeScript
- Diseño mobile moderno

---

# 🛠️ Stack utilizado

- React Native
- Expo SDK 54
- Expo Router
- Expo SQLite
- Expo Location
- Expo Image Picker
- React Native Maps
- TypeScript

---

# 📱 Screens

## Home
- Listado de planes
- Cards con imagen y ubicación
- Eliminación de planes

## Create Plan
- Formulario de creación
- Imagen opcional
- Ubicación opcional
- Vista previa del mapa

## Plan Detail
- Imagen completa
- Información del plan
- Mapa interactivo

---

# 🚀 Instalación

Clonar repositorio:

git clone <repo-url>

Entrar al proyecto:

cd bondup

Instalar dependencias:

npm install

Ejecutar proyecto:

npx expo start

---

# 📦 Dependencias principales

{
  "expo": "~54.0.33",
  "expo-router": "~6.0.23",
  "expo-sqlite": "~16.0.10",
  "expo-location": "~19.0.8",
  "expo-image-picker": "~17.0.11",
  "react-native-maps": "*"
}

---

# 📂 Estructura del proyecto

app/
  _layout.tsx
  index.tsx
  create.tsx
  plan/
    [id].tsx

components/
  PlanCard.tsx

services/
  database.ts

theme/
  colors.ts

---

# 🧠 Conceptos trabajados

- File-based routing
- Navegación dinámica
- Persistencia offline
- APIs nativas
- Componentización
- Hooks
- TypeScript
- UI mobile
- Arquitectura simple escalable


---

# 👨‍💻 Autor

Desarrollado por Pablo Macia.

LinkedIn: https://www.linkedin.com/in/pablomacia/

---

# 📄 Licencia

Proyecto educativo/demo.
