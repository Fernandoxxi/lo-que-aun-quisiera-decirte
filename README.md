# 🎬 Lo que aún quisiera decirte

<p align="center">
  Una experiencia cinematográfica creada para expresar aquello que a veces las palabras no consiguen transmitir.
</p>

<p align="center">
  <em>Algunos recuerdos permanecen, algunas palabras merecen ser dichas y algunos sentimientos merecen ser expresados desde el corazón.</em>
</p>

<p align="center">
  💗 React · TypeScript · Vite · Framer Motion
</p>

---

## 🌙 Sobre el proyecto

**Lo que aún quisiera decirte** es una experiencia web interactiva y cinematográfica creada para transmitir un mensaje de disculpa de una manera especial y significativa.

A través de una narrativa visual, fotografías, música y animaciones, la página acompaña al visitante por diferentes escenas que representan recuerdos, sentimientos, reflexiones y un mensaje final.

El proyecto busca transformar una simple disculpa en una experiencia audiovisual, cuidando cada detalle de diseño, interacción y presentación.

## ✨ Características

- 🎬 **Introducción cinematográfica:** una pantalla inicial con iluminación, efectos visuales y transiciones.
- 📸 **Galería de recuerdos:** espacio para presentar hasta 16 fotografías personales.
- 💌 **Carta interactiva:** una carta animada que revela un mensaje personalizado.
- 🎵 **Música ambiental:** reproductor integrado con controles de reproducción y volumen.
- ❤️ **Narrativa por escenas:** recorrido dividido en capítulos con transiciones animadas.
- ✨ **Efectos visuales:** partículas, iluminación, texturas y animaciones suaves.
- 🌙 **Final abierto:** un mensaje que permite expresar sentimientos sin exigir una respuesta.
- 📱 **Diseño adaptable:** experiencia optimizada principalmente para dispositivos móviles.

## 🛠️ Tecnologías utilizadas

- **React:** construcción de la interfaz.
- **TypeScript:** tipado y organización del código.
- **Vite:** entorno de desarrollo y compilación.
- **Framer Motion:** animaciones y transiciones.
- **Tailwind CSS:** estilos y diseño adaptable.
- **Lucide React:** iconografía.
- **HTML5 y CSS3:** estructura y presentación.
- **HTML Audio API:** reproducción y control de música.

## 📂 Estructura del proyecto

```text
Disculpa/
│
├── frontend/
│   ├── public/
│   │   ├── images/
│   │   │   ├── portada.jpg
│   │   │   ├── recuerdo-01.jpg
│   │   │   ├── recuerdo-02.jpg
│   │   │   └── ...
│   │   │
│   │   └── audio/
│   │       └── perdon-camila.mp3
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── FilmIntro.tsx
│   │   │   └── MusicPlayer.tsx
│   │   │
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   │
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
│
├── .gitignore
└── README.md
```

## 🚀 Instalación y ejecución

**1. Clonar el repositorio**

```bash
git clone https://github.com/TU-USUARIO/TU-REPOSITORIO.git
```

**2. Entrar en el proyecto**

```bash
cd TU-REPOSITORIO/frontend
```

**3. Instalar las dependencias**

```bash
npm install
```

**4. Iniciar el servidor de desarrollo**

```bash
npm run dev
```

Abre la dirección local que aparecerá en la terminal.

**5. Generar la versión de producción**

```bash
npm run build
```

## 🎨 Personalización

La experiencia puede adaptarse mediante fotografías, música, mensajes y elementos visuales.

**Fotografías**

Coloca las imágenes personales dentro de:

```text
frontend/public/images/
```

Utiliza los nombres `portada.jpg` y `recuerdo-01.jpg` hasta `recuerdo-16.jpg`.

**Música**

Coloca el archivo de audio en:

```text
frontend/public/audio/perdon-camila.mp3
```

El reproductor utiliza esta ruta para cargar la canción.

**Mensajes y escenas**

Edita `frontend/src/App.tsx` para modificar:

- Los textos de bienvenida.
- Los mensajes de cada capítulo.
- El contenido de la carta.
- Las reflexiones y promesas.
- El mensaje de despedida.

**Animaciones y diseño**

Modifica `frontend/src/index.css` y los componentes de `frontend/src/components/` para personalizar la apariencia, los efectos y las transiciones.

## 🌐 Despliegue en Vercel

El proyecto puede publicarse utilizando [Vercel](https://vercel.com/).

Configuración recomendada:

| Configuración | Valor |
|---|---|
| Framework Preset | Vite |
| Root Directory | `frontend` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

Una vez conectado el repositorio de GitHub, Vercel podrá generar automáticamente una nueva versión cuando se actualice la rama principal.

## 💜 Un pequeño mensaje

Este proyecto nació de una intención sencilla: encontrar una manera especial de expresar sentimientos, reconocer errores y transmitir palabras que merecen ser escuchadas.

Porque pedir perdón no consiste solamente en decirlo, sino también en reconocer, aprender y demostrar cambios con acciones.

**Las palabras pueden abrir una conversación. Los hechos demuestran la sinceridad.** ✨

---

<p align="center">
  Hecho con ❤️, creatividad y mucho sentimiento.
</p>