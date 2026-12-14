---
layout: default
title: "Blog"
lang: en
ref: blog
permalink: /en/blog/
---

{% assign lang_posts = site.posts | where: "lang", page.lang %}
{% assign blog_posts = lang_posts | where_exp: "post", "post.tipo != 'proyecto'" %}

<section class="page-header">
  <span class="hero-kicker"><i class="fa-solid fa-file-lines"></i> Articles &amp; Guides</span>
  <h1>Technical Blog</h1>
  <p>Articles, tutorials, architecture notes, and best practices on Linux systems, IT infrastructure, networking, and telecommunications.</p>
</section>

<section class="posts-section">
  <div class="section-heading">
    <h2>Blog Posts ({{ blog_posts.size }})</h2>
    <div class="filter-bar" role="group" aria-label="Filter blog articles by category">
      <button class="filter-btn active" data-filter="all">All</button>
      <button class="filter-btn" data-filter="systems">Systems</button>
      <button class="filter-btn" data-filter="telecommunications">Telecommunications</button>
      <button class="filter-btn" data-filter="infrastructure">Infrastructure</button>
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
      <p>No blog articles in English yet. Create a Markdown file in <code>_posts/en/</code> with <code>tipo: blog</code>.</p>
    </div>
  {% endif %}
</section>
