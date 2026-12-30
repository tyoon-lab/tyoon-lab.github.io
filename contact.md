---
layout: default
title: Contact
nav: contact
permalink: /contact/
description: "Contact Yoon Lab in the Department of Chemical Engineering at Kyung Hee University, Yongin, for research collaboration and student inquiries."
---

<section class="page-hero">
  <div class="container">
    <span class="section-kicker">Contact</span>
    <h1>Contact Yoon Lab</h1>
    <p>Department of Chemical Engineering, Kyung Hee University</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="contact-location">
      <figure class="contact-campus-photo">
        <a href="https://www.khu.ac.kr/eng/user/contents/view.do?menuNo=300050" target="_blank" rel="noopener noreferrer" aria-label="Open the official Global Campus map">
          <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Speculation_plaza.jpg/960px-Speculation_plaza.jpg" alt="Philosopher's Square at Kyung Hee University's Global Campus" width="960" height="540" loading="lazy">
        </a>
        <figcaption>
          <strong>Kyung Hee University · Global Campus</strong>
          <span>Philosopher's Square (2016). Photo: <a href="https://commons.wikimedia.org/wiki/File:Speculation_plaza.jpg" target="_blank" rel="noopener noreferrer">1997au</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></span>
        </figcaption>
      </figure>
      <article class="contact-card contact-address-card">
        <h2>Address</h2>
        <p>
          {% if site.lab.address_lines %}
            {% for line in site.lab.address_lines %}
              {{ line }}{% unless forloop.last %}<br>{% endunless %}
            {% endfor %}
          {% else %}
            Department of Chemical Engineering<br>
            Kyung Hee University<br>
            1732, Deogyeong-daero, Giheung-gu<br>
            Yongin-si, Gyeonggi-do 17104<br>
            Republic of Korea
          {% endif %}
        </p>
        <div class="contact-visit">
          <h3>Campus location</h3>
          <p><strong>Office:</strong> Woojungwon, Room 7043<br>
          <strong>Laboratory:</strong> Experimental Research Building B, Room 115</p>
          <p>Global Campus, Kyung Hee University.</p>
          <a class="btn secondary home-section-link" href="https://www.khu.ac.kr/eng/user/contents/view.do?menuNo=300050" target="_blank" rel="noopener noreferrer">Campus map &amp; directions</a>
        </div>
      </article>
    </div>

    <div class="contact-grid contact-inquiry-grid">
      <article class="contact-card">
        <h2>Email &amp; Telephone</h2>
        <p>
          <a href="mailto:{{ site.lab.email | default: 'tyoon@khu.ac.kr' }}">{{ site.lab.email | default: 'tyoon@khu.ac.kr' }}</a>
        </p>
        <p><a href="tel:+82312012475">+82-31-201-2475</a></p>
        <p>
          For research collaboration, student inquiries, and academic correspondence.
        </p>
      </article>

      <article class="contact-card">
        <h2>Inquiries</h2>
        <p>
          Prospective graduate students, undergraduate researchers, and collaborators are welcome to contact the PI by email.
        </p>
        <p>
          Please include a brief introduction, research interests, and relevant experience when contacting the lab.
        </p>
      </article>
    </div>
  </div>
</section>
