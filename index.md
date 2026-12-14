---
layout: default
title: "Home"
lang: en
ref: home
permalink: /en/
---

{% assign lang_posts = site.posts | where: "lang", page.lang %}
{% assign blog_posts = lang_posts | where_exp: "post", "post.tipo != 'proyecto'" %}
{% assign project_posts = lang_posts | where: "tipo", "proyecto" %}

<section class="hero">
  <span class="hero-kicker"><i class="fa-solid fa-wave-square"></i> Technical Log &amp; Projects</span>
  <h1>Engineering in <span class="accent">systems</span>, networking, and telecommunications.</h1>
  <p>We document real-world projects, infrastructure architectures, server deployments, and practical guides on modern networks and communications.</p>
</section>

{% assign latest_post = lang_posts.first %}
{% if latest_post %}
<section class="featured-section">
  <div class="section-heading">
    <h2>Featured Post</h2>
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
        {% if latest_post.tipo == "proyecto" %}Recent Project{% else %}Recent Article{% endif %}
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
    <div class="section-tabs" role="tablist" aria-label="Post sections">
      <button class="section-tab active" role="tab" aria-selected="true" data-tab="tab-blog">
        <i class="fa-solid fa-file-lines"></i> Blog <span class="tab-count">{{ blog_posts.size }}</span>
      </button>
      <button class="section-tab" role="tab" aria-selected="false" data-tab="tab-proyectos">
        <i class="fa-solid fa-diagram-project"></i> Projects <span class="tab-count">{{ project_posts.size }}</span>
      </button>
    </div>

    <a href="{{ '/en/blog/' | relative_url }}" class="section-view-all" id="tab-view-all-link"
       data-blog-url="{{ '/en/blog/' | relative_url }}"
       data-blog-label="View all Blog posts"
       data-projects-url="{{ '/en/projects/' | relative_url }}"
       data-projects-label="View all Projects">
      View all Blog posts <i class="fa-solid fa-arrow-right"></i>
    </a>
  </div>

  <div class="tab-panel active" id="tab-blog" role="tabpanel">
    {% if blog_posts.size > 0 %}
    <div class="posts-grid">
      {% for post in blog_posts limit: 6 %}
        {% include post_card.html post=post %}
      {% endfor %}
    </div>
    {% else %}
    <div class="empty-state">
      <p>No English blog articles yet. Add a Markdown file in <code>_posts/en/</code> with <code>tipo: blog</code>.</p>
    </div>
    {% endif %}
  </div>

  <div class="tab-panel" id="tab-proyectos" role="tabpanel" hidden>
    {% if project_posts.size > 0 %}
    <div class="posts-grid">
      {% for post in project_posts limit: 6 %}
        {% include post_card.html post=post %}
      {% endfor %}
    </div>
    {% else %}
    <div class="empty-state">
      <p>No English projects published yet. Add a Markdown file in <code>_posts/en/</code> with <code>tipo: proyecto</code>.</p>
    </div>
    {% endif %}
  </div>
</section>
