---
layout: default
title: "Inicio"
lang: es
ref: home
---

{% assign lang_posts = site.posts | where: "lang", page.lang %}
{% assign blog_posts = lang_posts | where_exp: "post", "post.tipo != 'proyecto'" %}
{% assign project_posts = lang_posts | where: "tipo", "proyecto" %}

<section class="hero">
  <span class="hero-kicker"><i class="fa-solid fa-wave-square"></i> Bitácora Técnica &amp; Proyectos</span>
  <h1>Ingeniería en <span class="accent">sistemas</span>, redes y telecomunicaciones.</h1>
  <p>Documentamos proyectos reales, arquitecturas de infraestructura, despliegue de servidores y guías prácticas sobre redes y comunicaciones modernas.</p>
</section>

{% assign latest_post = lang_posts.first %}
{% if latest_post %}
<section class="featured-section">
  <div class="section-heading">
    <h2>Publicación destacada</h2>
  </div>

  <a href="{{ latest_post.url | relative_url }}" class="featured-card">
    <div class="featured-media">
      {% if latest_post.img and latest_post.img != "" %}
        <img src="{{ latest_post.img }}" alt="{{ latest_post.title }}">
      {% else %}
        <div class="media-fallback">GARUND</div>
      {% endif %}
    </div>
    <div class="featured-body">
      <span class="featured-badge">
        {% if latest_post.tipo == "proyecto" %}Proyecto reciente{% else %}Artículo reciente{% endif %}
      </span>
      <h3>{{ latest_post.title }}</h3>
      <span class="post-date-inline">{% include fecha.html date=latest_post.date lang=page.lang %}</span>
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
  <div class="tabs-header">
    <div class="section-tabs" role="tablist" aria-label="Secciones de publicaciones">
      <button class="section-tab active" role="tab" aria-selected="true" data-tab="tab-blog">
        <i class="fa-solid fa-file-lines"></i> Blog <span class="tab-count">{{ blog_posts.size }}</span>
      </button>
      <button class="section-tab" role="tab" aria-selected="false" data-tab="tab-proyectos">
        <i class="fa-solid fa-diagram-project"></i> Proyectos <span class="tab-count">{{ project_posts.size }}</span>
      </button>
    </div>

    <a href="{{ '/blog/' | relative_url }}" class="section-view-all" id="tab-view-all-link"
       data-blog-url="{{ '/blog/' | relative_url }}"
       data-blog-label="Ver todo el Blog"
       data-projects-url="{{ '/proyectos/' | relative_url }}"
       data-projects-label="Ver todos los Proyectos">
      Ver todo el Blog <i class="fa-solid fa-arrow-right"></i>
    </a>
  </div>

  <div class="tab-panel active" id="tab-blog" role="tabpanel">
    <div class="posts-grid">
      {% for post in blog_posts limit: 6 %}
        {% include post_card.html post=post %}
      {% endfor %}
    </div>
  </div>

  <div class="tab-panel" id="tab-proyectos" role="tabpanel" hidden>
    <div class="posts-grid">
      {% for post in project_posts limit: 6 %}
        {% include post_card.html post=post %}
      {% endfor %}
    </div>
  </div>
</section>
