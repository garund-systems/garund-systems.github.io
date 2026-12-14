---
layout: default
title: "Blog"
lang: es
ref: blog
permalink: /blog/
---

{% assign lang_posts = site.posts | where: "lang", page.lang %}
{% assign blog_posts = lang_posts | where_exp: "post", "post.tipo != 'proyecto'" %}

<section class="page-header">
  <span class="hero-kicker"><i class="fa-solid fa-file-lines"></i> Artículos &amp; Guías</span>
  <h1>Blog Técnico</h1>
  <p>Artículos, tutoriales, notas de arquitectura y buenas prácticas sobre sistemas Linux, infraestructura, redes y telecomunicaciones.</p>
</section>

<section class="posts-section">
  <div class="section-heading">
    <h2>Publicaciones del Blog ({{ blog_posts.size }})</h2>
    <div class="filter-bar" role="group" aria-label="Filtrar artículos del blog por categoría">
      <button class="filter-btn active" data-filter="all">Todos</button>
      <button class="filter-btn" data-filter="sistemas">Sistemas</button>
      <button class="filter-btn" data-filter="telecomunicaciones">Telecomunicaciones</button>
      <button class="filter-btn" data-filter="infraestructura">Infraestructura</button>
    </div>
  </div>

  {% if blog_posts.size > 0 %}
  <div class="posts-grid">
    {% for post in blog_posts %}
      {% include post_card.html post=post %}
    {% endfor %}
  </div>
  {% else %}
    <div class="empty-state">
      <p>Aún no hay artículos en el blog. Crea un archivo Markdown en <code>_posts/es/</code> con <code>tipo: blog</code>.</p>
    </div>
  {% endif %}
</section>
