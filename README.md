# GARUND SYSTEMS — Blog Técnico y Proyectos (GitHub Pages + Jekyll)

Sitio web de **GARUND SYSTEMS** en GitHub Pages con publicaciones divididas automáticamente en **Blog** (`/blog/`) y **Proyectos** (`/proyectos/`) utilizando archivos Markdown.

## Cómo publicar y clasificar artículos

Todos los artículos se guardan en la carpeta `_posts/` con el formato `AAAA-MM-DD-titulo.md`. La pestaña en la que aparece cada artículo se controla con el campo `tipo:` en el encabezado (*Front Matter*):

### 1. Publicar en la pestaña **Blog**
Usa `_drafts/plantilla-blog.md` y coloca `tipo: blog` (si omites `tipo`, también se asignará automáticamente al Blog):

```yaml
---
layout: post
tipo: blog
title: "Título de tu artículo"
excerpt: "Descripción breve."
author: "GARUND SYSTEMS"
date: 2026-12-20
categories: [sistemas, telecomunicaciones]
---
```

### 2. Publicar en la pestaña **Proyectos**
Usa `_drafts/plantilla-proyecto.md` y coloca `tipo: proyecto` (opcionalmente puedes añadir `estado` y `repositorio`):

```yaml
---
layout: post
tipo: proyecto
estado: "Completado"
repositorio: "https://github.com/garundsystems/mi-proyecto"
title: "Nombre del proyecto"
excerpt: "Descripción breve del proyecto."
author: "GARUND SYSTEMS"
date: 2026-12-20
categories: [telecomunicaciones, infraestructura]
---
```

## Vista previa local

```bash
bundle install
bundle exec jekyll serve --livereload
```
