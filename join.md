---
layout: default
title: Join Us
nav: join
permalink: /join/
description: "Join Yoon Lab at Kyung Hee University. Graduate student recruitment for Fall 2027, undergraduate research inquiries, and research collaboration."
---

<section class="page-hero compact-page-hero">
  <div class="container">
    <span class="section-kicker">Join Us</span>
    <h1>Build electrochemical insight together</h1>
    <p>
      Yoon Lab welcomes students and collaborators who want to connect electrochemical
      measurements with hidden interfacial processes, degradation, and corrosion.
    </p>
  </div>
</section>

<section class="section join-section">
  <div class="container">
    <div class="join-intro">
      <div>
        <span class="section-kicker">Who we are looking for</span>
        <h2 class="section-title">Students interested in mechanisms, diagnostics, and materials</h2>
      </div>
      <p class="section-lead">
        The lab is open to students from chemical engineering, materials science, chemistry,
        energy engineering, mechanical engineering, electrical engineering, and related fields.
        Prior electrochemistry experience is helpful but not required; curiosity, consistency,
        and willingness to learn are more important.
      </p>
    </div>

    <div class="join-photo-grid" aria-label="Research and lab life at Yoon Lab">
      {% assign join_photos = "/assets/images/gallery/kecs-fall-group-2025-11.jpg|/assets/images/gallery/group-photo-2025-05-22.jpg" | split: "|" %}
      {% for path in join_photos %}
      {% assign photo = site.data.gallery | where: "image", path | first %}
      <figure class="join-photo-card">
        <a href="{{ '/gallery/' | relative_url }}" aria-label="Explore the gallery: {{ photo.title | escape }}">
          <img src="{{ photo.image | relative_url }}" alt="{{ photo.description | escape }}" loading="lazy">
        </a>
        <figcaption>{{ photo.title }} <span>· {{ photo.date | date: "%Y" }}</span></figcaption>
      </figure>
      {% endfor %}
    </div>
    <div class="join-photo-links"><a class="text-link" href="{{ '/gallery/' | relative_url }}">Explore lab life</a></div>

    <div class="join-card-grid">
      <article class="join-card">
        <div class="join-card-icon">01</div>
        <h3>Graduate students</h3>
        <p>
          For Fall 2027 admission, prospective M.S., Ph.D., and integrated M.S.–Ph.D. students are encouraged to contact
          the lab if they are interested in batteries, electrochemical diagnostics, degradation,
          corrosion, polymer electrolytes, or solid-state electrochemistry.
        </p>
      </article>

      <article class="join-card">
        <div class="join-card-icon">02</div>
        <h3>Undergraduate researchers</h3>
        <p>
          Undergraduate students can participate in literature review, electrode and electrolyte
          experiments, electrochemical measurements, data analysis, and research presentations.
        </p>
      </article>

      <article class="join-card">
        <div class="join-card-icon">03</div>
        <h3>Collaborators</h3>
        <p>
          We are interested in collaborations involving electrochemical characterization,
          impedance analysis, degradation diagnosis, corrosion, and energy-device interfaces.
        </p>
      </article>
    </div>
  </div>
</section>

<section class="section alt">
  <div class="container">
    <div class="join-two-column">
      <div>
        <span class="section-kicker">Research fit</span>
        <h2 class="section-title">Topics that fit the lab</h2>
        <p class="section-lead">
          Applicants do not need to match one topic exactly. A good fit is an interest in using
          electrochemical signals and materials characterization to answer mechanistic questions.
        </p>
      </div>

      <div class="join-topic-list">
        <div class="join-topic">Electrochemical interfaces and degradation</div>
        <div class="join-topic">Battery corrosion and current-collector failure</div>
        <div class="join-topic">EIS, DRT, PITT/GITT, QCM, RRDE, and transient analysis</div>
        <div class="join-topic">Solid-state and polymer electrolytes</div>
        <div class="join-topic">Aqueous and non-aqueous energy-storage systems</div>
        <div class="join-topic">Data-driven and model-informed electrochemical diagnostics</div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="join-two-column reverse">
      <div class="join-steps-card">
        <h3>How to contact</h3>
        <ol class="join-steps">
          <li>
            <strong>Prepare a short email.</strong>
            Briefly describe your background, research interests, and why you are interested in Yoon Lab.
          </li>
          <li>
            <strong>Attach basic materials.</strong>
            A CV or resume and a short description of your research interests, relevant coursework,
            or previous project experience are helpful.
          </li>
          <li>
            <strong>Send to the PI.</strong>
            Contact <a href="mailto:{{ site.lab.email | default: 'tyoon@khu.ac.kr' }}">{{ site.lab.email | default: 'tyoon@khu.ac.kr' }}</a> with the subject line <em>Prospective student inquiry</em>.
          </li>
        </ol>
      </div>

      <div>
        <span class="section-kicker">Lab culture</span>
        <h2 class="section-title">What we value</h2>
        <p class="section-lead">
          We value careful experiments, honest interpretation, quantitative reasoning,
          clear writing, and steady progress. Students are encouraged to connect physical
          understanding with experimental evidence and to develop their own scientific questions.
        </p>
      </div>
    </div>
  </div>
</section>

<section class="section alt">
  <div class="container">
    <div class="callout join-callout">
      <div>
        <h2>Interested in joining Yoon Lab?</h2>
        <p>
          Please send a brief email with your CV or resume and a short statement of research interests.
        </p>
      </div>
      <a class="btn primary" href="mailto:{{ site.lab.email | default: 'tyoon@khu.ac.kr' }}">Contact the PI</a>
    </div>
  </div>
</section>
