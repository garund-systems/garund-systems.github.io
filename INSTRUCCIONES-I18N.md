# Guía de instalación del soporte bilingüe (ES / EN)

## 1. Copiar archivos al repositorio
Copia y reemplaza el contenido de este paquete en la raíz de tu repositorio `garund-systems-blog/`.
Tus carpetas `assets/`, `.git/` y `_posts/` existentes **no se sobreescriben**.

## 2. Organizar tus posts actuales
Dentro de `_posts/`, crea dos subcarpetas:
- `_posts/es/` → mueve aquí tus 4 archivos `.md` actuales en español.
- `_posts/en/` → aquí irán tus nuevos artículos y proyectos en inglés.

## 3. Vincular traducciones con `ref`
Para que el botón `EN` / `ES` de la barra de navegación (y el enlace "También disponible en...") lleve exactamente a la traducción del mismo artículo, agrega la misma clave `ref` en el Front Matter de ambos archivos:

En `_posts/es/2026-12-10-arquitectura-red-segmentada-vlans.md`:
```yaml
ref: arquitectura-vlans
```

En `_posts/en/2026-12-10-segmented-network-architecture-vlans.md`:
```yaml
ref: arquitectura-vlans
```

*(Si un post aún no tiene traducción en el otro idioma, el botón simplemente llevará al inicio del otro idioma sin dar error 404.)*

## 4. Nota sobre `tipo: proyecto` y categorías
- Mantén `tipo: proyecto` (o `tipo: blog`) igual en ambos idiomas dentro del Front Matter para que los layouts y pestañas clasifiquen correctamente el post; la etiqueta visible en pantalla se traduce automáticamente (`Proyecto` / `Project`).
- En los posts en inglés, usa categorías en inglés (`systems`, `telecommunications`, `infrastructure`) para que coincidan con los botones de filtro en `/en/blog/` y `/en/projects/`.

## 5. Ajuste opcional en `assets/js/main.js`
Si en `assets/js/main.js` tienes código que cambia el texto y enlace de `#tab-view-all-link` al hacer clic en las pestañas del inicio (`Blog` / `Proyectos`), puedes leer los atributos `data-*` que ya dejamos listos en `index.md` y `en/index.md`:
```js
const viewAll = document.getElementById('tab-view-all-link');
if (viewAll) {
  if (targetTab === 'tab-proyectos') {
    viewAll.href = viewAll.dataset.projectsUrl;
    viewAll.innerHTML = `${viewAll.dataset.projectsLabel} <i class="fa-solid fa-arrow-right"></i>`;
  } else {
    viewAll.href = viewAll.dataset.blogUrl;
    viewAll.innerHTML = `${viewAll.dataset.blogLabel} <i class="fa-solid fa-arrow-right"></i>`;
  }
}
```
