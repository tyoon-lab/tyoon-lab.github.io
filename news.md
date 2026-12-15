---
layout: default
title: News
nav: news
permalink: /news/
description: "News, publications, recruiting, conferences, awards, and selected milestones from Yoon Lab."
---

<section class="page-hero compact-page-hero">
  <div class="container">
    <span class="section-kicker">News & Updates</span>
    <h1>News, publications, and opportunities</h1>
    <p>Recent publications, recruiting notices, conference activities, awards, thesis defenses, graduations, and selected milestones from Yoon Lab.</p>
  </div>
</section>

<section class="section news-page-section">
  <div class="container">
    <div class="news-page-intro clean-news-intro">
      <div>
        <span class="section-kicker">Latest updates</span>
        <h2 class="section-title">What is new in Yoon Lab</h2>
      </div>
      <p>Selected updates on publications, recruiting, conferences, awards, thesis defenses, graduations, and major lab milestones.</p>
    </div>

    <div class="news-category-grid" aria-label="News categories">
      <article class="news-category-card">
        <span>01</span>
        <h3>Publications</h3>
        <p>Accepted and published papers from the lab.</p>
      </article>
      <article class="news-category-card">
        <span>02</span>
        <h3>Recruiting & members</h3>
        <p>Graduate recruiting, new members, and student milestones.</p>
      </article>
      <article class="news-category-card">
        <span>03</span>
        <h3>Milestones</h3>
        <p>Conference participation, awards, thesis defenses, and graduations.</p>
      </article>
    </div>

    <div class="news-timeline-head">
      <span class="section-kicker">Timeline</span>
      <h3>Recent news</h3>
    </div>

    {% assign news_items = site.data.news | sort: "date" | reverse %}
    <div class="news-timeline">
      {% for item in news_items %}
      <article class="news-timeline-item">
        <div class="news-date-block">
          <time datetime="{{ item.date }}">{% if item.display_date %}{{ item.display_date }}{% else %}{{ item.date | date: "%Y.%m.%d" }}{% endif %}</time>
          <span>{{ item.category }}</span>
        </div>
        <div class="news-content-block">
          <h3>
            {% if item.link and item.link != "" %}
              <a href="{{ item.link | relative_url }}">{{ item.title }}</a>
            {% else %}
              {{ item.title }}
            {% endif %}
          </h3>
          <p>{{ item.summary }}</p>
          {% if item.photos or item.external_links or item.details %}
          <div class="news-actions">
            {% if item.photos or item.details %}
              {% assign first_photo = item.photos | first %}
              <a class="news-action" href="{% if first_photo %}{{ first_photo | relative_url }}{% else %}#news-details-{{ forloop.index }}{% endif %}" data-news-open aria-haspopup="dialog" aria-controls="news-viewer" data-news-title="{{ item.title | escape }}">{% if item.details %}View details{% elsif item.photos.size == 1 %}View photo (1){% else %}View photos ({{ item.photos.size }}){% endif %}</a>
              <template data-news-content>
                {% if item.details %}<p data-news-detail>{{ item.details | escape }}</p>{% endif %}
                {% for path in item.photos %}
                  {% assign photo = site.data.gallery | where: "image", path | first %}
                  <a data-news-photo href="{{ path | relative_url }}" data-caption="{{ photo.title | escape }} · {{ photo.date | escape }}" data-alt="{{ photo.description | default: photo.title | escape }}">{{ photo.title | escape }}</a>
                {% endfor %}
              </template>
              {% if item.details %}<noscript><p id="news-details-{{ forloop.index }}">{{ item.details | escape }}</p></noscript>{% endif %}
            {% endif %}
            {% for link in item.external_links %}
              <a class="news-action" href="{{ link.url | escape }}" target="_blank" rel="noopener noreferrer">{{ link.label | escape }} <span aria-hidden="true">↗</span><span class="news-sr-only"> (opens in a new tab)</span></a>
            {% endfor %}
          </div>
          {% endif %}
        </div>
      </article>
      {% endfor %}
    </div>
  </div>
</section>

<dialog class="gallery-viewer news-viewer" id="news-viewer" aria-labelledby="news-viewer-title">
  <div class="gallery-viewer-inner">
    <div class="gallery-viewer-top">
      <p id="news-viewer-title"></p>
      <button type="button" data-news-close aria-label="Close news viewer" autofocus>Close ×</button>
    </div>
    <p data-news-detail-text hidden></p>
    <img data-news-full alt="" hidden>
    <p data-news-caption aria-live="polite" hidden></p>
    <div class="gallery-viewer-controls" data-news-controls hidden>
      <button type="button" data-news-prev aria-label="Previous photo">← Previous</button>
      <span data-news-count aria-live="polite"></span>
      <button type="button" data-news-next aria-label="Next photo">Next →</button>
    </div>
  </div>
</dialog>
