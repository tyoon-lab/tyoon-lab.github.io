---
layout: default
title: Research
nav: research
permalink: /research/
description: "Research at Yoon Lab spans mechanistic electrochemical diagnostics, interfacial degradation, corrosion, and solid-state and polymer electrolytes."
---
<section class="page-hero research-hero">
  <div class="container">
    <span class="section-kicker">Research</span>
    <h1>Electrochemical signals as windows into hidden states and mechanisms</h1>
    <p>Yoon Lab develops quantitative approaches to understand how interfaces, transport limitations, side reactions, degradation, and corrosion determine the performance and lifetime of electrochemical energy systems.</p>
  </div>
</section>
<section class="section research-overview">
  <div class="container">
    <span class="section-kicker">Research Approach</span>
    <h2 class="section-title">From signals to mechanisms</h2>
    <p class="section-lead">Electrochemical measurements provide a route to information about hidden processes. The aim is to connect that information with diagnosis and, ultimately, performance prediction.</p>
    <div class="research-flow" aria-label="Research approach">
      <article><span>01 · MEASURE</span><h3>Signals</h3><p>EIS, PITT/GITT, QCM, RRDE and complementary characterization</p></article>
      <article><span>02 · EXTRACT</span><h3>Reaction information</h3><p>Characteristic times, contributions, rates, transport and resistance</p></article>
      <article><span>03 · INTERPRET</span><h3>Mechanisms</h3><p>Interfaces, side reactions, degradation and physical limitations</p></article>
      <article><span>04 · APPLY</span><h3>Diagnosis &amp; prediction</h3><p>Understand system states and investigate links to performance</p></article>
    </div>
    <nav class="research-jump" aria-label="Research themes">
      {% for theme in site.data.research_visual %}<a href="#{{ theme.slug }}">{{ theme.title }}</a>{% endfor %}
    </nav>
  </div>
</section>
<section class="section alt research-themes-visual">
  <div class="container">
    <span class="section-kicker">Research Themes</span>
    <h2 class="section-title">Research themes and selected studies</h2>
    {% for theme in site.data.research_visual %}
    <section class="research-feature" id="{{ theme.slug }}">
      <div class="research-feature-head"><span class="research-feature-number">{{ theme.number }}</span><h3>{{ theme.title }}</h3></div>
      <div class="research-feature-grid">
        <div>
          <p class="research-feature-description">{{ theme.description }}</p>
          <div class="research-tags">{% for tag in theme.tags %}<span>{{ tag }}</span>{% endfor %}</div>
          <h4 class="research-paper-label">Selected publications</h4>
          <div class="research-selected">
            {% for number in theme.papers %}
            {% assign paper = site.data.publications | where: "number", number | first %}
            {% if paper %}
            <article>
              <span class="research-paper-journal">{{ paper.journal | escape }} · {{ paper.year }}</span>
              <a href="https://doi.org/{{ paper.doi }}">{{ paper.title | escape }} <span aria-hidden="true">↗</span></a>
              {% assign context = theme.paper_context[forloop.index0] %}
              {% if context %}<p style="margin:5px 0 0;color:var(--slate-500);font-size:.86rem;line-height:1.45">{{ context | escape }}</p>{% endif %}
            </article>
            {% endif %}
            {% endfor %}
          </div>
        </div>
        <figure class="research-visual">
          <img src="{{ theme.image | relative_url }}" alt="{{ theme.caption | escape }}" width="600" height="330" loading="lazy">
          <figcaption>{{ theme.caption }}</figcaption>
        </figure>
      </div>
      {% if theme.slug == "interfaces" %}
      <div class="research-published">
        <a href="https://cdn.ncbi.nlm.nih.gov/pmc/blobs/bb6e/6364491/feb63cbdb859/ADVS-6-1801007-g005.jpg" aria-label="View full published impedance figure" target="_blank" rel="noopener">
          <img src="https://cdn.ncbi.nlm.nih.gov/pmc/blobs/bb6e/6364491/feb63cbdb859/ADVS-6-1801007-g005.jpg" alt="Published Nyquist plots of coated and uncoated graphite-silicon electrodes at the first, twentieth and fiftieth cycles" width="360" height="517" loading="lazy">
        </a>
        <div><span class="research-paper-journal">Published figure · Advanced Science, 2019</span><h4>Impedance evolution during cycling</h4><p>Electrochemical impedance measurements compare coated and uncoated graphite–silicon composite electrodes at successive cycles, connecting the signal evolution with interfacial degradation.</p><p class="research-credit">Figure 5, Son et al., Adv. Sci. 6, 1801007 (2019). Reproduced without modification under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6364491/#fig5">Original article and figure</a>.</p></div>
      </div>
      {% endif %}
    </section>
    {% endfor %}
  </div>
</section>
<section class="section research-applications">
  <div class="container">
    <span class="section-kicker">Research Highlights</span>
    <h2 class="section-title">Recent research achievements</h2>
    <p class="section-lead">Selected recent publications across our research themes.</p>
    <div class="research-application-grid">
      {% assign featured_papers = site.data.publications | where: "featured", true %}
      {% assign years = featured_papers | map: "year" | uniq | sort | reverse %}
      {% assign shown = 0 %}
      {% for year in years %}
        {% assign year_papers = featured_papers | where: "year", year | sort: "journal_if" | reverse %}
        {% for paper in year_papers %}
          {% if shown >= 3 %}{% break %}{% endif %}
          {% if paper.doi and paper.doi != "" %}
            <article class="paper-card">
              <span class="research-paper-journal">{{ paper.journal | escape }} · {{ paper.year }}</span>
              <h3>{{ paper.highlight | default: paper.title | escape }}</h3>
              <a class="text-link" href="https://doi.org/{{ paper.doi }}">Read publication ↗</a>
            </article>
            {% assign shown = shown | plus: 1 %}
          {% endif %}
        {% endfor %}
        {% if shown >= 3 %}{% break %}{% endif %}
      {% endfor %}
    </div>
    <details class="research-more">
      <summary>More publications by publication category</summary>
      <p>The broader publication categories below include sensing and energy materials in addition to the four research themes above.</p>
      {% for theme in site.data.publication_themes %}
      <h3>{{ theme.title }}</h3>
      <ul>
        {% assign theme_pubs = site.data.publications | where: "category", theme.slug | where: "research_featured", true | sort: "featured_order" %}
        {% for paper in theme_pubs %}<li><a class="text-link" href="https://doi.org/{{ paper.doi }}">{{ paper.title | escape }}</a> · {{ paper.journal | escape }}, {{ paper.year }}</li>{% endfor %}
      </ul>
      {% endfor %}
    </details>
    <a class="btn primary" href="{{ '/publications/' | relative_url }}">View full publication list →</a>
  </div>
</section>
