---
layout: default
title: Gallery
permalink: /gallery/
nav: gallery
description: "Photos from Yoon Lab at Kyung Hee University, including conference presentations, awards, graduations, and research lab activities."
---

<section class="page-hero">
  <div class="container">
    <span class="section-kicker">Gallery</span>
    <h1>Lab moments and activities</h1>
    <p>
      A visual record of research activities, conferences, experiments, and everyday life in Yoon Lab.
    </p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="gallery-intro">
      <div>
        <span class="section-kicker">Yoon Lab Gallery</span>
        <h2 class="section-title">Research, people, and lab life</h2>
      </div>
      <p class="section-lead">
        Snapshots from conferences, thesis defenses, awards, and everyday moments in Yoon Lab.
        This page records the people, milestones, and memories behind our research.
      </p>
    </div>

    <div class="gallery-grid">
      {% assign gallery_items = site.data.gallery | sort: "date" | reverse %}
      {% for item in gallery_items %}
      <article class="gallery-card">
        {% if item.image and item.image != "" %}
          <a class="gallery-photo-link" href="{{ item.image | relative_url }}" data-gallery-photo aria-label="View full photo: {{ item.title | escape }}" data-caption="{{ item.title | escape }} · {{ item.date | escape }}">
            <img src="{{ item.image | relative_url }}" alt="{{ item.title | escape }}" class="gallery-image"{% if item.side_crop %} style="--gallery-side-crop: {{ item.side_crop }}%;"{% endif %} loading="lazy">
          </a>
        {% else %}
          <div class="gallery-placeholder" aria-hidden="true">
            <span>{{ item.category | default: 'Gallery' }}</span>
          </div>
        {% endif %}
        <div class="gallery-card-body">
          <div class="gallery-meta">
            <span>{{ item.category }}</span>
            {% if item.date and item.date != "" %}<time>{{ item.date }}</time>{% endif %}
          </div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
        </div>
      </article>
      {% endfor %}
    </div>
  </div>
</section>

<dialog class="gallery-viewer" id="gallery-viewer" aria-labelledby="gallery-viewer-caption">
  <div class="gallery-viewer-inner">
    <div class="gallery-viewer-top">
      <p id="gallery-viewer-caption"></p>
      <button type="button" data-gallery-close aria-label="Close photo viewer" autofocus>Close ×</button>
    </div>
    <img data-gallery-full alt="">
    <div class="gallery-viewer-controls">
      <button type="button" data-gallery-prev aria-label="Previous photo">← Previous</button>
      <span data-gallery-count aria-live="polite"></span>
      <button type="button" data-gallery-next aria-label="Next photo">Next →</button>
    </div>
  </div>
</dialog>
