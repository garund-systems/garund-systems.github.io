---
layout: default
title: "Proyectos"
lang: es
ref: projects
permalink: /proyectos/
---

{% assign lang_posts = site.posts | where: "lang", page.lang %}
{% assign project_posts = lang_posts | where: "tipo", "proyecto" %}

<section class="page-header">
  <span class="hero-kicker"><i class="fa-solid fa-diagram-project"></i> Implementaciones Reales</span>
  <h1>Proyectos de GARUND SYSTEMS</h1>
  <p>Documentación técnica de implementaciones en campo: segmentación de redes, servidores autoalojados, monitoreo e infraestructura de telecomunicaciones.</p>
</section>

<section class="posts-section">
  <div class="section-heading">
    <h2>Proyectos documentados ({{ project_posts.size }})</h2>
    <div class="filter-bar" role="group" aria-label="Filtrar proyectos por categoría">
      <button class="filter-btn active" data-filter="all">Todos</button>
      <button class="filter-btn" data-filter="telecomunicaciones">Telecomunicaciones</button>
      <button class="filter-btn" data-filter="sistemas">Sistemas</button>
      <button class="filter-btn" data-filter="infraestructura">Infraestructura</button>
    </div>
  </div>

  {% if project_posts.size > 0 %}
  <div class="posts-grid">
    {% for post in project_posts %}
      {% include post_card.html post=post %}
    {% endfor %}
  </div>
  {% else %}
    <div class="empty-state">
      <p>Aún no hay proyectos publicados. Crea un archivo Markdown en <code>_posts/es/</code> con <code>tipo: proyecto</code>.</p>
    </div>
  {% endif %}
</section>
