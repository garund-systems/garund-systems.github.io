---
layout: default
title: "Inicio"
---

<section class="hero">
  <span class="hero-kicker"><i class="fa-solid fa-wave-square"></i> Bitácora Técnica &amp; Proyectos</span>
  <h1>Ingeniería en <span class="accent">sistemas</span>, redes y telecomunicaciones.</h1>
  <p>Documentamos proyectos reales, arquitecturas de infraestructura, despliegue de servidores y guías prácticas sobre redes y comunicaciones modernas.</p>
</section>

{% assign latest_post = site.posts.first %}
{% if latest_post %}
<section class="featured-section">
  <div class="section-heading">
    <h2>Publicación destacada</h2>
  </div>

  <a href="{{ latest_post.url | relative_url }}" class="featured-card">
    <div class="featured-media">
      {% if latest_post.img %}
        <img src="{{ latest_post.img }}" alt="{{ latest_post.title }}">
      {% else %}
        <div class="media-fallback">GARUND</div>
      {% endif %}
    </div>
    <div class="featured-body">
      <span class="featured-badge">Más reciente</span>
      <h3>{{ latest_post.title }}</h3>
      <span class="post-date-inline">{% include fecha_es.html date=latest_post.date %}</span>
      <p>{{ latest_post.excerpt | strip_html | truncate: 190 }}</p>
      <div class="post-tags">
        {% for cat in latest_post.categories %}
          <span class="tag">{{ cat }}</span>
        {% endfor %}
      </div>
    </div>
  </a>
</section>
{% endif %}

<section class="posts-section">
  <div class="section-heading">
    <h2>Todas las publicaciones</h2>
    <div class="filter-bar" role="group" aria-label="Filtrar artículos por categoría">
      <button class="filter-btn active" data-filter="all">Todos</button>
      <button class="filter-btn" data-filter="sistemas">Sistemas</button>
      <button class="filter-btn" data-filter="telecomunicaciones">Telecomunicaciones</button>
      <button class="filter-btn" data-filter="proyectos">Proyectos</button>
      <button class="filter-btn" data-filter="infraestructura">Infraestructura</button>
    </div>
  </div>

  <div class="posts-grid">
    {% for post in site.posts %}
    <a href="{{ post.url | relative_url }}" class="post-card" data-categories="{{ post.categories | join: ',' }}">
      <div class="post-card-media">
        {% if post.img %}
          <img src="{{ post.img }}" alt="{{ post.title }}">
        {% else %}
          <div class="media-fallback">GARUND</div>
        {% endif %}
      </div>
      <div class="post-card-body">
        <span class="post-date-inline">{% include fecha_es.html date=post.date %}</span>
        <h3>{{ post.title }}</h3>
        <p>{{ post.excerpt | strip_html | truncate: 130 }}</p>
        <div class="post-tags">
          {% for cat in post.categories %}
            <span class="tag">{{ cat }}</span>
          {% endfor %}
        </div>
      </div>
    </a>
    {% endfor %}
  </div>
</section>
