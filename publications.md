---
layout: default
title: Publications
nav: publications
permalink: /publications/
description: "Journal publications by Yoon Lab on electrochemical diagnostics, battery interfaces, corrosion, electrolytes, and energy materials."
---
<section class="page-hero compact-page-hero">
  <div class="container">
    <span class="section-kicker">Publications</span>
    <h1>Publications</h1>
    <p>Full publication list of Yoon Lab. Selected publications by research direction are highlighted in the Research page.</p>
  </div>
</section>

<section class="section publication-list-section">
  <div class="container">
    <div class="publication-list-head" id="publication-list-top" tabindex="-1">
      <div>
        <span class="section-kicker">Full List</span>
        <h2 class="section-title">Full publication list</h2>
      </div>
      <p>Publications are shown in reverse chronological order. Thematic selected papers are integrated into the Research page to keep this page concise.</p>
    </div>

    {% assign year_groups = site.data.publications | group_by: "year" %}
    <nav class="publication-year-nav" aria-label="Jump to publications by year">
      <div class="publication-year-links">
        {% for group in year_groups %}
        <a href="#year-{{ group.name | slugify }}">{{ group.name }}</a>
        {% endfor %}
      </div>
    </nav>

    <div class="full-publication-list slim-publication-list">
      {% for group in year_groups %}
      <section class="publication-year-group" id="year-{{ group.name | slugify }}">
        <h3>{{ group.name }}</h3>
        <div class="publication-entry-list">
          {% for paper in group.items %}
          <article class="publication-entry slim-publication-entry">
            <div class="publication-entry-number">#{{ paper.number }}</div>
            <div class="publication-entry-body">
              <h4>
                {% if paper.doi and paper.doi != "" %}
                <a href="https://doi.org/{{ paper.doi }}" target="_blank" rel="noopener">{{ paper.title }}</a>
                {% elsif paper.link and paper.link != "" %}
                <a href="{{ paper.link }}" target="_blank" rel="noopener">{{ paper.title }}</a>
                {% else %}
                {{ paper.title }}
                {% endif %}
              </h4>
              <p class="publication-authors">{{ paper.authors }}</p>
              <p class="publication-journal">
                <em>{{ paper.journal }}</em>{% if paper.volume and paper.volume != "" %}, {{ paper.volume }}{% endif %}{% if paper.issue and paper.issue != "" %}({{ paper.issue }}){% endif %}{% if paper.pages and paper.pages != "" %}, {{ paper.pages }}{% endif %}, {{ paper.year }}.
              </p>
            </div>
          </article>
          {% endfor %}
        </div>
      </section>
      {% endfor %}
    </div>
    <a class="publication-back-top" href="#publication-list-top" data-publication-back-top aria-label="Back to publication year links" title="Back to publication year links" hidden><span aria-hidden="true">↑</span> Top</a>
  </div>
</section>
