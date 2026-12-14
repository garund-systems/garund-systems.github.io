---
layout: default
title: "Projects"
lang: en
ref: projects
permalink: /en/projects/
---

{% assign lang_posts = site.posts | where: "lang", page.lang %}
{% assign project_posts = lang_posts | where: "tipo", "proyecto" %}

<section class="page-header">
  <span class="hero-kicker"><i class="fa-solid fa-diagram-project"></i> Real-World Implementations</span>
  <h1>GARUND SYSTEMS Projects</h1>
  <p>Technical documentation of field implementations: network segmentation, self-hosted servers, infrastructure monitoring, and telecommunications systems.</p>
</section>

<section class="posts-section">
  <div class="section-heading">
    <h2>Documented Projects ({{ project_posts.size }})</h2>
    <div class="filter-bar" role="group" aria-label="Filter projects by category">
      <button class="filter-btn active" data-filter="all">All</button>
      <button class="filter-btn" data-filter="telecommunications">Telecommunications</button>
      <button class="filter-btn" data-filter="systems">Systems</button>
      <button class="filter-btn" data-filter="infrastructure">Infrastructure</button>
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
      <p>No projects published in English yet. Create a Markdown file in <code>_posts/en/</code> with <code>tipo: proyecto</code>.</p>
    </div>
  {% endif %}
</section>
