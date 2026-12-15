"""Fail before deploy for missing local resources, invalid metadata or duplicate records."""
import collections
import json
import pathlib
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from urllib.parse import unquote, urljoin, urlsplit

ROOT = pathlib.Path("_site").resolve()
BASE = "https://yoonlab.khu.ac.kr"
PAGES = ["", "research/", "people/", "publications/", "news/", "gallery/", "join/", "contact/"]
errors = []
warnings = []
def require(ok, message):
    if not ok:
        errors.append(message)

class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.in_head = False
        self.seo = collections.defaultdict(list)
        self.links = []
        self.h1 = 0
        self.current = []
        self.images = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "head": self.in_head = True
        if tag == "h1": self.h1 += 1
        if tag == "a" and a.get("aria-current") == "page": self.current.append(a.get("href"))
        if tag in ("a", "link", "script", "img"):
            value = a.get("href") or a.get("src")
            if value: self.links.append(value)
        if tag == "img": self.images.append(a)
        if tag == "title": self.seo["title"].append(self.in_head)
        if tag == "meta":
            # jekyll-seo-tag 2.9.1 emits twitter:description and og:description on one tag.
            for k in {a.get("name"), a.get("property")}:
                if k in ("description", "og:title", "og:description", "og:url"):
                    self.seo[k].append((self.in_head, a.get("content")))
        if tag == "link" and a.get("rel") == "canonical":
            self.seo["canonical"].append((self.in_head, a.get("href")))
    def handle_endtag(self, tag):
        if tag == "head": self.in_head = False

def local_path(url, page_url):
    u = urlsplit(urljoin(page_url, url))
    if u.scheme not in ("http", "https") or u.netloc != urlsplit(BASE).netloc:
        return None
    p = ROOT / unquote(u.path).lstrip("/")
    return p / "index.html" if p.is_dir() or u.path.endswith("/") else p

descriptions = []
for route in PAGES:
    url = BASE + "/" + route
    path = ROOT / route / "index.html"
    if not path.is_file():
        errors.append(f"Missing page: {route or '/'}")
        continue
    page = Page()
    page.feed(path.read_text(encoding="utf-8"))
    require(page.h1 == 1, f"{url}: expected one H1")
    require(page.seo["title"] == [True], f"{url}: expected one title in head")
    for key in ("description", "og:title", "og:description", "og:url", "canonical"):
        v = page.seo[key]
        require(len(v) == 1 and v[0][0] and bool(v[0][1]), f"{url}: missing, misplaced or duplicate {key}")
    for key in ("canonical", "og:url"):
        require(page.seo[key] == [(True, url)], f"{url}: wrong {key}")
    if len(page.seo["description"]) == 1:
        descriptions.append(page.seo["description"][0][1])
    require(page.current == ["/" + route], f"{url}: wrong active navigation: {page.current}")
    for img in page.images:
        require("alt" in img, f"{url}: missing image alt attribute: {img.get('src')}")
    for link in set(page.links):
        p = local_path(link, url)
        if p is not None:
            require(p.is_file(), f"{url}: missing internal resource {link}")
require(len(descriptions) == len(set(descriptions)), "Duplicate page descriptions")
try:
    sitemap = ET.parse(ROOT / "sitemap.xml")
    urls = {x.text for x in sitemap.findall(".//{http://www.sitemaps.org/schemas/sitemap/0.9}loc")}
    require({BASE + "/" + route for route in PAGES}.issubset(urls), "Sitemap missing official page URL")
except (OSError, ET.ParseError) as exc:
    errors.append(f"Sitemap: {exc}")

# Use the same Ruby YAML parser as the Jekyll environment; avoid adding a Python dependency.
data = json.loads(subprocess.check_output(["ruby", "-ryaml", "-rjson", "-rdate", "-e",
    'puts JSON.generate(Dir["_data/*.yml"].to_h { |f| [File.basename(f, ".yml"), YAML.safe_load_file(f, permitted_classes: [Date, Time], aliases: true)] })'],
    text=True))
pubs = data["publications"]
for key in ("number", "doi", "title"):
    vals = [" ".join(str(p.get(key) or "").lower().split()) for p in pubs]
    duplicates = [v for v, count in collections.Counter(v for v in vals if v).items() if count > 1]
    require(not duplicates, f"Duplicate publications {key}: {duplicates}")
for p in pubs:
    doi = str(p.get("doi") or "").strip()
    if doi:
        require(bool(re.fullmatch(r"10\.\d{4,9}/\S+", doi)), f"Invalid DOI syntax: {doi}")
    elif not p.get("link"):
        warnings.append(f"Publication has no DOI/link: {p.get('title')}")
gallery_paths = []
for item in data["gallery"]:
    image = item.get("image")
    if image:
        gallery_paths.append(image)
        p = local_path(image, BASE + "/")
        require(p is not None and p.is_file(), f"Missing gallery photo: {image}")
require(len(gallery_paths) == len(set(gallery_paths)), "Duplicate gallery image paths")
for item in data["news"]:
    photos = item.get("photos") or []
    require(isinstance(photos, list) and len(photos) == len(set(photos)), f"Invalid or duplicate news photos: {item.get('title')}")
    for photo in photos:
        require(photo in gallery_paths, f"News photo is not in Gallery: {photo}")
    for link in item.get("external_links") or []:
        require(bool(link.get("label")) and urlsplit(link.get("url") or "").scheme == "https" and bool(urlsplit(link.get("url") or "").netloc), f"Invalid news external link: {link}")
for group in ("graduate_students", "undergraduate_students"):
    for person in data["people"].get(group) or []:
        require(isinstance(person, dict) and bool(person.get("name")), f"Blank member entry: {group}")
for warning in warnings: print("WARNING:", warning)
for error in errors: print("ERROR:", error, file=sys.stderr)
if errors: sys.exit(1)
print(f"Validated {len(PAGES)} pages, {len(pubs)} publications, {len(gallery_paths)} gallery photos, sitemap and local resources.")
