#!/usr/bin/env python3
from pathlib import Path
import re
import shutil
import sys

repo = Path.cwd()
index_path = repo / "index.html"
css_path = repo / "assets" / "css" / "style.css"
gallery_path = repo / "_data" / "gallery.yml"

for path in (index_path, css_path, gallery_path):
    if not path.exists():
        print(f"ERROR: {path} not found.")
        print("Run this file from the tyoon-lab.github.io repository root.")
        sys.exit(1)

index = index_path.read_text(encoding="utf-8")
css = css_path.read_text(encoding="utf-8")

section_start = "<!-- === Inside Yoon Lab photo strip: START === -->"
section_end = "<!-- === Inside Yoon Lab photo strip: END === -->"

photo_section = r'''<!-- === Inside Yoon Lab photo strip: START === -->
<section class="section home-photo-strip">
  <div class="container">
    <div class="home-photo-strip-head">
      <div>
        <span class="section-kicker">Inside Yoon Lab</span>
        <h2 class="section-title">Research, collaboration, and lab life</h2>
      </div>
      <a class="home-photo-strip-link" href="{{ '/gallery/' | relative_url }}">
        Explore the gallery →
      </a>
    </div>

    <div class="home-photo-grid">
      {% for item in site.data.gallery limit:3 %}
      <a class="home-photo-card" href="{{ '/gallery/' | relative_url }}">
        <img src="{{ item.image | relative_url }}"
             alt="{{ item.title }}"
             loading="lazy">
        <span class="home-photo-overlay"></span>
        <span class="home-photo-copy">
          <small>{{ item.category }} · {{ item.date }}</small>
          <strong>{{ item.title }}</strong>
        </span>
      </a>
      {% endfor %}
    </div>
  </div>
</section>
<!-- === Inside Yoon Lab photo strip: END === -->'''

if section_start in index and section_end in index:
    index = re.sub(
        re.escape(section_start) + r".*?" + re.escape(section_end),
        photo_section,
        index,
        count=1,
        flags=re.DOTALL,
    )
else:
    marker = '''<section class="section">
  <div class="container split">
    <div>
      <span class="section-kicker">Selected Research Highlights</span>'''

    if marker not in index:
        print("ERROR: Could not find the Selected Research Highlights section.")
        sys.exit(2)

    index = index.replace(marker, photo_section + "\n\n" + marker, 1)

css_start = "/* === Home gallery photo strip: START === */"
css_end = "/* === Home gallery photo strip: END === */"

css_block = r'''/* === Home gallery photo strip: START === */
.home-photo-strip {
  overflow: hidden;
}

.home-photo-strip-head {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 28px;
  margin-bottom: 28px;
}

.home-photo-strip-head .section-title {
  margin-bottom: 0;
}

.home-photo-strip-link {
  flex: 0 0 auto;
  margin-bottom: 7px;
  color: var(--navy-900);
  font-weight: 800;
  text-decoration: none;
}

.home-photo-strip-link:hover {
  color: var(--gold-600);
}

.home-photo-grid {
  display: grid;
  grid-template-columns: 1.28fr 1fr 1fr;
  gap: 18px;
}

.home-photo-card {
  position: relative;
  display: block;
  min-height: 310px;
  overflow: hidden;
  border: 1px solid rgba(15, 43, 75, .12);
  border-radius: 22px;
  background: var(--navy-900);
  box-shadow: var(--shadow);
}

.home-photo-card img {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 310px;
  object-fit: cover;
  transition: transform .5s ease;
}

.home-photo-card:hover img {
  transform: scale(1.04);
}

.home-photo-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      to top,
      rgba(5, 18, 36, .90) 0%,
      rgba(5, 18, 36, .40) 38%,
      rgba(5, 18, 36, .03) 72%
    );
}

.home-photo-copy {
  position: absolute;
  left: 24px;
  right: 24px;
  bottom: 22px;
  color: var(--white);
}

.home-photo-copy small {
  display: block;
  margin-bottom: 7px;
  color: var(--gold-400);
  font-size: .78rem;
  font-weight: 850;
  letter-spacing: .06em;
  text-transform: uppercase;
}

.home-photo-copy strong {
  display: block;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(1.18rem, 1.7vw, 1.48rem);
  line-height: 1.22;
}

@media (max-width: 980px) {
  .home-photo-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .home-photo-card:first-child {
    grid-column: 1 / -1;
  }
}

@media (max-width: 700px) {
  .home-photo-strip-head {
    align-items: flex-start;
    flex-direction: column;
    gap: 10px;
  }

  .home-photo-grid {
    grid-template-columns: 1fr;
  }

  .home-photo-card:first-child {
    grid-column: auto;
  }

  .home-photo-card,
  .home-photo-card img {
    min-height: 255px;
  }
}
/* === Home gallery photo strip: END === */'''

if css_start in css and css_end in css:
    css = re.sub(
        re.escape(css_start) + r".*?" + re.escape(css_end),
        css_block,
        css,
        count=1,
        flags=re.DOTALL,
    )
else:
    css = css.rstrip() + "\n\n" + css_block + "\n"

for path in (index_path, css_path):
    backup = path.with_suffix(path.suffix + ".before-home-gallery-strip")
    if not backup.exists():
        shutil.copy2(path, backup)

index_path.write_text(index, encoding="utf-8")
css_path.write_text(css, encoding="utf-8")

print("Home gallery photo strip added.")
print()
print("Uses the first three entries from _data/gallery.yml.")
print("No research-card illustrations were added.")
print()
print("Next:")
print("  bundle exec jekyll serve --livereload")
print("  Open http://localhost:4000/")
print("  Press Ctrl+F5 once after the server reloads.")
