# GARUND SYSTEMS — Blog Técnico (GitHub Pages + Jekyll)

Sitio web y blog técnico de **GARUND SYSTEMS**, diseñado para publicar artículos de proyectos, sistemas, infraestructura y telecomunicaciones utilizando **Markdown** y **GitHub Pages**.

## Identidad visual aplicada
- **Paleta de colores:** Naranja `#E07A3A`, Carbón `#242223`, Claro `#F0F1F2`, Neutro `#757575`.
- **Tipografías:** `Righteous` (marca), `Rethink Sans` (interfaz y lectura), `JetBrains Mono` (bloques de código).
- **Funciones incluidas:** Modo claro/oscuro persistente, filtro de artículos por categoría, tiempo estimado de lectura, fechas en español, resaltado de sintaxis con Prism.js y botón de copiar código.

## Cómo publicar un nuevo artículo en Markdown

1. Crea un archivo nuevo dentro de la carpeta `_posts/` siguiendo la convención de nombres de Jekyll:
   ```text
   _posts/AAAA-MM-DD-titulo-sin-acentos-ni-espacios.md
   ```
2. Usa como base la plantilla ubicada en `_drafts/plantilla-articulo.md` y agrega el encabezado (*Front Matter*):
   ```yaml
   ---
   layout: post
   title: "Mi nuevo proyecto de telecomunicaciones"
   excerpt: "Descripción breve del artículo."
   author: "GARUND SYSTEMS"
   date: 2026-12-20
   categories: [telecomunicaciones, proyectos]
   img: "/assets/images/portada.webp" # Opcional
   ---
   ```
3. Haz `git add .`, `git commit -m "Nuevo artículo"` y `git push`. GitHub Pages compilará y publicará el cambio automáticamente.

## Cómo subirlo a GitHub Pages

1. Crea un repositorio en GitHub (por ejemplo `garundsystems.github.io` o un repositorio de proyecto como `blog`).
2. Sube todos los archivos de esta carpeta a la rama `main`.
3. En `_config.yml`, ajusta `url`, `baseurl` (déjalo vacío `""` si usas dominio propio o `<usuario>.github.io`; pon `"/nombre-repo"` si es un repositorio de proyecto), y tus redes sociales/correo.
4. Ve a **Settings → Pages** en tu repositorio y selecciona **Deploy from a branch → `main` / `/ (root)`**.

## Vista previa local (opcional)

```bash
bundle install
bundle exec jekyll serve --livereload
```
Abre `http://127.0.0.1:4000` en tu navegador.
